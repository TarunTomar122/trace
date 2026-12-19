import PublicHeader from "@/components/PublicHeader";

// Same frame as the blog index (site header, left-set masthead, topic links,
// a dated reading list) so nothing jumps when the page arrives.
const bar = "animate-pulse rounded-[4px] bg-[#eceef5]";

export default function BlogLoading() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />
      <div aria-busy="true" className="mx-auto w-[min(1240px,calc(100%-40px))] pb-24">
        <div className="grid gap-6 pb-8 pt-12 sm:pt-20 lg:grid-cols-[1.45fr_1fr] lg:items-end">
          <div>
            <div className={`${bar} h-3 w-28`} />
            <div className={`${bar} mt-5 h-14 w-full max-w-[640px] sm:h-20`} />
            <div className={`${bar} mt-3 h-14 w-3/4 max-w-[480px] sm:h-20`} />
          </div>
          <div>
            <div className={`${bar} h-4 w-full max-w-[420px]`} />
            <div className={`${bar} mt-2.5 h-4 w-2/3 max-w-[300px]`} />
            <div className={`${bar} mt-6 h-12 w-48`} />
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className={`${bar} h-4 w-24`} />
          ))}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-[1.12fr_1fr] md:items-center">
          <div className="aspect-[16/9] animate-pulse rounded-[6px] bg-[#f3f5ff] md:aspect-[4/3]" />
          <div>
            <div className={`${bar} h-3 w-32`} />
            <div className={`${bar} mt-4 h-9 w-full`} />
            <div className={`${bar} mt-2 h-9 w-2/3`} />
            <div className={`${bar} mt-5 h-4 w-full`} />
            <div className={`${bar} mt-2 h-4 w-4/5`} />
          </div>
        </div>
      </div>
    </div>
  );
}
