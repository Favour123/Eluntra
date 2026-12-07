const MARQUEE_ITEMS = [
  'Convert Image to PDF',
  'Merge PDF',
  'Compress PDF',
  'Reduce Video Size',
  'Word to PowerPoint',
  'Video to GIF',
  'Compress Image',
  'Extract Audio',
  'Presentation Covers',
  'Split PDF Pages',
];

export function CapabilityMarquee() {
  return (
    <div
      aria-label="Popular file conversions"
      className="relative overflow-hidden border-y border-slate-200/80 bg-white/70 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#081322]/75"
    >
      <div className="animate-eluntra-marquee flex items-center gap-8">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-8 font-display text-xs font-semibold tracking-[0.16em] text-slate-600 uppercase whitespace-nowrap dark:text-slate-300"
              >
                <span>{item}</span>
                <span className="text-[#088395] dark:text-cyan-400" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
