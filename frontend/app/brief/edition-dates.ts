/** Archive labels for edition dates (YYYY-MM-DD), read in UTC like formatEditionDate. */

export function editionTitle(count: number): string {
  return count === 1 ? 'One big story in tech' : `${count} big things in tech`;
}

function parse(date: string): Date {
  return new Date(`${date}T12:00:00Z`);
}

/** "December 2026": the archive's month heading. */
export function editionMonth(date: string): string {
  return parse(date).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' });
}

/** { weekday: "Thursday", day: "Dec 18" }: the archive's date column. */
export function editionDay(date: string): { weekday: string; day: string } {
  const parsed = parse(date);
  return {
    weekday: parsed.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long' }),
    day: parsed.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }),
  };
}

/** Editions grouped by calendar month, newest first, in the order given. */
export function groupByMonth<T extends { date: string }>(editions: T[]): { key: string; label: string; editions: T[] }[] {
  const groups: { key: string; label: string; editions: T[] }[] = [];
  for (const edition of editions) {
    const key = edition.date.slice(0, 7);
    const last = groups[groups.length - 1];
    if (last?.key === key) last.editions.push(edition);
    else groups.push({ key, label: editionMonth(edition.date), editions: [edition] });
  }
  return groups;
}
