'use client';

import { useSyncExternalStore } from 'react';

// The cached page is shared by all time zones. Format the next delivery
// in the browser, including when London changes clocks before the next send.
const subscribe = () => () => {};
const fallback = () => '8:30 GMT/BST';

function localDeliveryTime(): string {
  const now = new Date();
  const london = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London', hour: '2-digit', hourCycle: 'h23',
  });
  const delivery = new Date(now);
  for (let day = 0; day <= 1; day++) {
    delivery.setUTCDate(now.getUTCDate() + day);
    delivery.setUTCHours(8, 30, 0, 0);
    if (london.format(delivery) === '09') delivery.setUTCHours(7);
    if (delivery > now) break;
  }
  return delivery.toLocaleTimeString(undefined, {
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  });
}

export default function LandingDeliveryTime() {
  const label = useSyncExternalStore(subscribe, localDeliveryTime, fallback);
  return <span className="clock">{label}</span>;
}
