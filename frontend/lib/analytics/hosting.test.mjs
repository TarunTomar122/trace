import test from 'node:test';
import assert from 'node:assert/strict';
import { isHostingNetwork, parseAsn } from './hosting.ts';

test('cloud, hosting and VPN-farm networks are dropped', () => {
  assert.equal(isHostingNetwork(16509, 'Amazon.com, Inc.'), true);
  assert.equal(isHostingNetwork(396982, 'Google LLC'), true);
  assert.equal(isHostingNetwork(8075, 'Microsoft Corporation'), true);
  assert.equal(isHostingNetwork(9009, 'M247 Europe SRL'), true);
  // An unlisted small host is caught by its name.
  assert.equal(isHostingNetwork(65001, 'Example Hosting LLC'), true);
  assert.equal(isHostingNetwork(null, 'Acme Cloud Servers'), true);
  assert.equal(isHostingNetwork(26496, 'GoDaddy.com, LLC'), true);
});

test('networks people browse through are kept', () => {
  for (const [asn, org] of [
    [7922, 'Comcast Cable Communications, LLC'], [22773, 'Cox Communications Inc.'], [21928, 'T-Mobile USA, Inc.'],
    [2856, 'British Telecommunications PLC'], [13335, 'Cloudflare, Inc.'], [36183, 'Akamai Technologies, Inc.'],
    [54113, 'Fastly, Inc.'], [16591, 'Google Fiber Inc.'], [null, null], [null, ''],
    [65002, 'Cloud Telecom'], [65003, 'Dedicated Fiber Ltd'], [65004, 'Colo Broadband'],
  ]) assert.equal(isHostingNetwork(asn, org), false, `${asn} ${org}`);
  // A people network wins over a name that sounds like servers.
  assert.equal(isHostingNetwork(13335, 'Cloudflare Hosting'), false);
});

test('only a plain AS number parses', () => {
  assert.equal(parseAsn('16509'), 16509);
  assert.equal(parseAsn(' 7922 '), 7922);
  for (const bad of ['', null, undefined, '0', '-1', 'AS16509', '1.5', '99999999999']) assert.equal(parseAsn(bad), null, String(bad));
});
