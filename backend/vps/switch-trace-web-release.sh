#!/bin/bash
# Run as root on the VPS: install the uploaded release and switch to it, rolling back on failure.
# Installed as /usr/local/sbin/trace-web-switch-release (with prune-releases.sh as /usr/local/sbin/prune-releases):
#   sudo trace-web-switch-release /tmp/<release>.tgz <release-name>
# After a good switch it marks the release installed and keeps the 3 most recently installed releases plus
# the live one (2026-12-09: 22 old releases had filled 4.5 GB of a disk shared with Stocksbrew).
set -euo pipefail
tarball=${1:?usage: trace-web-switch-release TARBALL NAME} name=${2:?usage: trace-web-switch-release TARBALL NAME}
[[ $name =~ ^[A-Za-z0-9][A-Za-z0-9._-]*$ ]] || { echo "bad release name: $name" >&2; exit 1; }
base=/srv/trace-web
prev=$(readlink -f "$base/current")
next="$base/releases/$name"
test ! -e "$next"
mkdir -p "$next"
# A failed install must not leave a half-unpacked release behind to take a keep slot.
trap 'rm -rf -- "$next"' ERR
tar -xzf "$tarball" -C "$next"
test -f "$next/server.js"
test -z "$(find "$next" -maxdepth 3 -name '.env*' -print -quit)"
cp -an "$prev/.next/static/." "$next/.next/static/"
# A Mac build only ships darwin sharp; without the linux one /_next/image fails. Reuse the live release's.
for d in sharp-linux-x64 sharp-libvips-linux-x64; do
  if [[ ! -d $next/node_modules/@img/$d && -d $prev/node_modules/@img/$d ]]; then
    mkdir -p "$next/node_modules/@img"
    cp -a "$prev/node_modules/@img/$d" "$next/node_modules/@img/$d" && echo "copied $d from the live release"
  fi
done
chown -R root:trace-web "$next"
chmod -R g+rX,o-rwx "$next"
mkdir -p "$next/.next/cache"
chown -R trace-web:trace-web "$next/.next/cache"
# Next writes refreshed ISR pages under .next/server/route-cache; without it every refresh fails with EACCES.
mkdir -p "$next/.next/server/route-cache"
chown -R trace-web:trace-web "$next/.next/server/route-cache"
find "$next/.next/server/app" -type d -exec chmod g+w {} +
find "$next/.next/server/app" -type f \( -name '*.html' -o -name '*.rsc' -o -name '*.meta' -o -name '*.body' \) -exec chmod g+w {} +
trap - ERR
rollback(){
  echo "rolling back to $prev" >&2
  ln -sfn "$prev" "$base/.switch"; mv -Tf "$base/.switch" "$base/current"
  systemctl restart trace-web
}
trap rollback ERR
ln -sfn "$next" "$base/.switch"
mv -Tf "$base/.switch" "$base/current"
systemctl restart trace-web
curl --retry 15 --retry-delay 1 --retry-connrefused --max-time 15 -fsS -o /dev/null http://127.0.0.1:3817/brief
test "$(curl -sS -o /dev/null -w '%{http_code}' http://127.0.0.1:3817/r/abcdefgh)" = 307
systemctl is-active trace-web
trap - ERR
touch "$next/.installed"
echo "switched to $next (previous: $prev)"
prune-releases "$base" 3 || echo "warning: pruning old releases failed" >&2
