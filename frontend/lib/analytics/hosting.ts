/**
 * Visits from cloud and hosting networks (AWS, Google Cloud, Azure, VPS hosts,
 * VPN server farms). Automated browsers and AI agents run real Chrome there, so
 * they pass the User-Agent checks in ua.ts, open one page for a second or two and
 * leave: on Trace they were most of the "readers" of the daily brief pages. The
 * beacon (app/api/a) drops them like any other bot.
 *
 * The network comes from Cloudflare (request.cf.asn and asOrganization, passed on
 * by cloudflare/worker.mjs as X-Trace-Client-ASN and X-Trace-Client-AS-Org).
 * Networks real people browse through are never matched: Cloudflare (WARP),
 * Akamai and Fastly (iCloud Private Relay), Apple, and every home or mobile ISP.
 * A reader on a commercial VPN, a cloud desktop (Windows 365, WorkSpaces) or a
 * corporate proxy hosted on a cloud can be dropped too; that is the trade.
 */

/** Cloud, hosting and VPN-farm networks by AS number. */
const HOSTING_ASNS: ReadonlySet<number> = new Set([
  // Amazon / AWS
  16509, 14618, 8987, 7224, 38895,
  // Google Cloud and Google's own crawlers and agents (not Google Fiber, 16591)
  15169, 396982, 19527, 36040, 36492, 139070, 139190, 43515,
  // Microsoft / Azure
  8075, 8068, 8069, 8070, 8071, 8072, 8073, 8074, 12076,
  // Oracle, IBM / SoftLayer, Alibaba, Tencent, Huawei, Baidu, ByteDance
  31898, 36351, 45102, 37963, 132203, 45090, 136907, 55990, 38365, 396986,
  // DigitalOcean, Linode / Akamai Cloud, Vultr, OVH, Hetzner, Scaleway, Contabo, Leaseweb, IONOS, Hostinger
  14061, 63949, 20473, 16276, 24940, 213230, 12876, 51167, 60781, 16265, 28753, 8560, 47583,
  // GoDaddy, Hivelocity, BuyVM, Clouvider, Netcup, Selectel, Timeweb, Aeza, Fly.io, Kamatera, Equinix Metal, UCloud
  26496, 29802, 53667, 62240, 197540, 49505, 9123, 210644, 40509, 36007, 54825, 135377,
  // Hurricane Electric and GTT also carry some offices and IPv6 tunnels, but on Trace's traffic they were
  // single-second visits from servers (14 of the brief's "readers" in one week came through GTT).
  6939, 3257,
  // VPN and proxy server farms: M247, Datacamp / CDN77, PacketHub, Latitude.sh, HostRoyale, Servers.com,
  // ColoCrossing, Psychz, QuadraNet, Zenlayer, 1GSERVERS, LogicWeb, Web2Objects, LonConnect, DZCRD, Iver, Aceville
  9009, 212238, 60068, 141039, 396356, 203020, 7979, 36352, 40676, 8100, 21859, 14315, 64286, 62874, 212286, 132817,
  49419, 139341,
]);

/** Networks real people browse through even though they also run servers. */
const PEOPLE_ASNS: ReadonlySet<number> = new Set([
  13335, 209242, // Cloudflare, incl. WARP
  20940, 16625, 36183, 16702, 17204, // Akamai, incl. iCloud Private Relay
  54113, // Fastly (iCloud Private Relay)
  714, 6185, // Apple
  16591, // Google Fiber
]);

/** Organisation names that say "servers", for the many small hosts not listed above. */
// Not "cloud" or "dedicated": small ISPs use those words ("Cloud Telecom", "Dedicated Fiber").
const HOSTING_ORG = /\b(hosting|hoster|servers|data ?cent(er|re)s?|vps|colocation)\b/i;

/** The network's AS number from the Worker's header, or null. */
export function parseAsn(value: string | null | undefined): number | null {
  const n = Number((value ?? "").trim());
  return Number.isInteger(n) && n > 0 && n < 2 ** 32 ? n : null;
}

/** True when the visit comes from a cloud, hosting or VPN-farm network. */
export function isHostingNetwork(asn: number | null | undefined, org: string | null | undefined): boolean {
  if (asn != null && PEOPLE_ASNS.has(asn)) return false;
  if (asn != null && HOSTING_ASNS.has(asn)) return true;
  return HOSTING_ORG.test((org ?? "").slice(0, 200));
}
