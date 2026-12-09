#!/bin/bash
# prune-releases BASE [KEEP]: delete old releases under BASE/releases, keeping the KEEP most recently
# installed ones and whatever BASE/current points at. Releases with an .installed marker (the deploy
# steps touch it after a good switch) rank first, newest marker first; unmarked ones (failed or
# half-installed) follow by folder ctime, so they never push a good rollback release out.
# Used by the Trace web and tarat.space garden deploys (2026-12-09, shared disk at 95%).
set -euo pipefail
shopt -s nullglob
base=${1:?usage: prune-releases BASE [KEEP]} keep=${2:-3}
[[ $keep =~ ^[0-9]+$ ]] && (( keep >= 2 )) || { echo "KEEP must be a number >= 2" >&2; exit 1; }
base=$(readlink -f -- "$base")
rel=$base/releases
cur=$(readlink -f -- "$base/current")
[[ -n $cur && -d $cur && -d $rel ]] || { echo "no current release under $base" >&2; exit 1; }
mapfile -d '' -t newest_first < <(
  for d in "$rel"/*/; do
    d=${d%/}
    [[ -L $d ]] && continue
    if t=$(stat -c %Y -- "$d/.installed" 2>/dev/null); then g=1; else g=0 t=$(stat -c %Z -- "$d"); fi
    printf '%s\t%s\t%s\0' "$g" "$t" "$d"
  done | sort -z -t $'\t' -k1,1nr -k2,2nr
)
n=0
for entry in "${newest_first[@]}"; do
  d=${entry#*$'\t'}; d=${d#*$'\t'}
  n=$((n + 1))
  (( n <= keep )) && continue
  real=$(readlink -f -- "$d")
  [[ $real == "$cur" || $cur == "$real"/* ]] && continue
  [[ $(dirname -- "$real") == "$rel" ]] || continue
  rm -rf -- "$real" && echo "pruned ${real##*/}"
done
