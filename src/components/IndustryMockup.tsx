import type { IndustryMockupType } from '../data/industries';

interface IndustryMockupProps {
  type: IndustryMockupType;
  name: string;
}

export default function IndustryMockup({ type, name }: IndustryMockupProps) {
  return (
    <div
      aria-label={`${name} website preview mockup`}
      className="w-full aspect-[16/10] rounded-md border border-[#E5E5E5] bg-[#FAFAFA] overflow-hidden flex flex-col"
    >
      {/* Mini Browser Top Bar */}
      <div className="px-3 py-1.5 border-b border-[#E5E5E5] bg-white flex items-center justify-between">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D4]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D4]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D4]" />
        </div>
        <span className="text-[9px] font-mono text-[#888888] truncate max-w-[140px]">
          {type}.tsunova.demo
        </span>
      </div>

      {/* Tailored Monochrome UI Preview */}
      <div className="flex-1 p-3.5 flex flex-col justify-between bg-white">
        {type === 'schools' && (
          <>
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F0F0]">
              <span className="text-[9px] font-semibold text-[#111111]">ACADEMY PORTAL</span>
              <span className="text-[8px] font-mono text-[#666666]">ADMISSIONS OPEN</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto py-1">
              <div className="col-span-2 bg-[#111111] text-white p-2 rounded-xs space-y-1">
                <div className="h-1.5 w-12 bg-white/40 rounded-xs" />
                <div className="h-2.5 w-4/5 bg-white rounded-xs" />
                <div className="h-1.5 w-2/3 bg-white/60 rounded-xs" />
              </div>
              <div className="border border-[#E5E5E5] p-2 rounded-xs space-y-1.5">
                <div className="text-[8px] font-mono text-[#666666]">NOTICES</div>
                <div className="h-1.5 w-full bg-[#E5E5E5]" />
                <div className="h-1.5 w-4/5 bg-[#E5E5E5]" />
                <div className="h-1.5 w-3/4 bg-[#E5E5E5]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="h-3 bg-[#F5F5F5] border border-[#E5E5E5] rounded-xs" />
              <div className="h-3 bg-[#F5F5F5] border border-[#E5E5E5] rounded-xs" />
              <div className="h-3 bg-[#F5F5F5] border border-[#E5E5E5] rounded-xs" />
            </div>
          </>
        )}

        {type === 'hospitals' && (
          <>
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F0F0]">
              <span className="text-[9px] font-semibold text-[#111111]">CLINIC &amp; CARE</span>
              <span className="text-[8px] font-mono text-[#111111] border border-[#111111] px-1.5 py-0.5 rounded-xs">
                BOOK VISIT
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 my-auto py-1">
              <div className="p-2 border border-[#E5E5E5] rounded-xs space-y-1.5">
                <div className="text-[8px] font-mono text-[#666666]">DEPARTMENTS</div>
                <div className="h-2 w-4/5 bg-[#111111]" />
                <div className="h-1.5 w-full bg-[#E5E5E5]" />
                <div className="h-1.5 w-2/3 bg-[#E5E5E5]" />
              </div>
              <div className="p-2 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xs space-y-1.5">
                <div className="text-[8px] font-mono text-[#666666]">OPD SLOTS</div>
                <div className="flex gap-1">
                  <span className="h-3 flex-1 bg-[#111111] rounded-xs" />
                  <span className="h-3 flex-1 border border-[#D4D4D4] rounded-xs" />
                </div>
                <div className="h-2 w-full bg-[#D4D4D4]" />
              </div>
            </div>
            <div className="h-2 w-1/2 bg-[#E5E5E5] rounded-xs" />
          </>
        )}

        {type === 'cafes' && (
          <>
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F0F0]">
              <span className="text-[9px] font-semibold text-[#111111]">ROASTERY MENU</span>
              <span className="text-[8px] font-mono text-[#666666]">TABLE BOOKING</span>
            </div>
            <div className="grid grid-cols-12 gap-2 my-auto py-1 items-center">
              <div className="col-span-5 h-14 bg-[#111111] rounded-xs flex items-end p-1.5">
                <span className="text-[8px] font-mono text-white/80">ESPRESSO BAR</span>
              </div>
              <div className="col-span-7 space-y-1.5">
                {[1, 2, 3].map((row) => (
                  <div key={row} className="flex items-center justify-between border-b border-[#F0F0F0] pb-1">
                    <div className="h-1.5 w-16 bg-[#333333] rounded-xs" />
                    <div className="h-1.5 w-6 bg-[#A3A3A3] rounded-xs" />
                  </div>
                ))}
              </div>
            </div>
            <div className="h-2 w-2/3 bg-[#E5E5E5] rounded-xs" />
          </>
        )}

        {type === 'hotels' && (
          <>
            <div className="bg-[#111111] text-white p-2.5 rounded-xs flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-[8px] font-mono text-white/70">HERITAGE STAY</div>
                <div className="h-2 w-20 bg-white rounded-xs" />
              </div>
              <div className="h-4 w-12 bg-white text-[#111111] text-[7px] font-mono flex items-center justify-center rounded-xs">
                RESERVE
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              {['Suite 01', 'Suite 02', 'Suite 03'].map((s) => (
                <div key={s} className="border border-[#E5E5E5] rounded-xs p-1.5 space-y-1">
                  <div className="h-6 bg-[#E5E5E5] rounded-xs" />
                  <div className="text-[8px] font-mono text-[#111111]">{s}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {type === 'pharmacies' && (
          <>
            <div className="flex items-center gap-2 pb-2 border-b border-[#F0F0F0]">
              <div className="flex-1 h-5 border border-[#D4D4D4] rounded-xs px-2 flex items-center">
                <span className="text-[8px] text-[#888888]">Search medicines &amp; wellness...</span>
              </div>
              <div className="h-5 px-2 bg-[#111111] text-white text-[8px] font-mono flex items-center rounded-xs">
                UPLOAD RX
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 my-auto py-1">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center gap-2 p-1.5 border border-[#EFEFEF] rounded-xs">
                  <div className="w-4 h-4 bg-[#E5E5E5] rounded-xs shrink-0" />
                  <div className="space-y-1 flex-1">
                    <div className="h-1.5 w-4/5 bg-[#111111]" />
                    <div className="h-1 w-1/2 bg-[#A3A3A3]" />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {type === 'ecommerce' && (
          <>
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F0F0]">
              <span className="text-[9px] font-semibold text-[#111111]">STOREFRONT</span>
              <span className="text-[8px] font-mono text-[#111111]">CART (02)</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto py-1">
              {[1, 2, 3].map((p) => (
                <div key={p} className="space-y-1">
                  <div className="h-10 bg-[#EAEAEA] border border-[#E5E5E5] rounded-xs" />
                  <div className="h-1.5 w-3/4 bg-[#111111]" />
                  <div className="h-1.5 w-1/2 bg-[#888888]" />
                </div>
              ))}
            </div>
            <div className="h-1.5 w-1/3 bg-[#D4D4D4] rounded-xs" />
          </>
        )}

        {type === 'portfolios' && (
          <>
            <div className="flex items-center justify-between pb-2">
              <div className="h-2.5 w-24 bg-[#111111] rounded-xs" />
              <div className="text-[8px] font-mono text-[#666666]">INDEX 2026</div>
            </div>
            <div className="grid grid-cols-12 gap-2 my-auto">
              <div className="col-span-7 h-16 bg-[#111111] rounded-xs p-2 flex items-end">
                <div className="h-2 w-16 bg-white/80" />
              </div>
              <div className="col-span-5 h-16 border border-[#E5E5E5] bg-[#F5F5F5] rounded-xs p-2 flex flex-col justify-between">
                <div className="h-1.5 w-10 bg-[#111111]" />
                <div className="h-1.5 w-full bg-[#CCCCCC]" />
              </div>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#F0F0F0]">
              <div className="h-1.5 w-12 bg-[#888888]" />
              <div className="h-1.5 w-12 bg-[#111111]" />
            </div>
          </>
        )}

        {type === 'travel' && (
          <>
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F0F0]">
              <span className="text-[9px] font-semibold text-[#111111]">EXPEDITIONS</span>
              <span className="text-[8px] font-mono text-[#666666]">12 DAYS · 5,364M</span>
            </div>
            <div className="grid grid-cols-12 gap-2 my-auto py-1">
              <div className="col-span-5 bg-[#111111] rounded-xs h-14 p-2 flex flex-col justify-between text-white">
                <span className="text-[8px] font-mono text-white/70">ROUTE</span>
                <span className="text-[9px] font-semibold">TREK GUIDE</span>
              </div>
              <div className="col-span-7 space-y-1.5">
                {['Day 01 · Arrival', 'Day 02 · Trailhead', 'Day 03 · Ridge'].map((d) => (
                  <div key={d} className="text-[8px] font-mono text-[#333333] border-b border-[#F0F0F0] pb-0.5">
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {type === 'news' && (
          <>
            <div className="text-center pb-1.5 border-b border-[#111111]">
              <span className="text-[10px] font-bold tracking-tight text-[#111111]">
                THE KATHMANDU CHRONICLE
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2 my-auto py-1">
              <div className="col-span-7 space-y-1.5 border-r border-[#E5E5E5] pr-2">
                <div className="h-2.5 w-full bg-[#111111]" />
                <div className="h-2.5 w-3/4 bg-[#111111]" />
                <div className="h-1.5 w-full bg-[#D4D4D4]" />
                <div className="h-1.5 w-5/6 bg-[#D4D4D4]" />
              </div>
              <div className="col-span-5 space-y-1.5">
                <div className="h-7 bg-[#E5E5E5] rounded-xs" />
                <div className="h-1.5 w-full bg-[#333333]" />
                <div className="h-1.5 w-2/3 bg-[#A3A3A3]" />
              </div>
            </div>
          </>
        )}

        {type === 'corporate' && (
          <>
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F0F0]">
              <span className="text-[9px] font-semibold text-[#111111]">ENTERPRISE</span>
              <span className="text-[8px] font-mono text-[#666666]">OVERVIEW</span>
            </div>
            <div className="space-y-2 my-auto py-1">
              <div className="h-3 w-3/4 bg-[#111111] rounded-xs" />
              <div className="h-1.5 w-full bg-[#D4D4D4] rounded-xs" />
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="p-1.5 border border-[#E5E5E5] rounded-xs">
                  <div className="h-2 w-8 bg-[#111111] mb-1" />
                  <div className="h-1 w-full bg-[#CCCCCC]" />
                </div>
                <div className="p-1.5 border border-[#E5E5E5] rounded-xs">
                  <div className="h-2 w-8 bg-[#111111] mb-1" />
                  <div className="h-1 w-full bg-[#CCCCCC]" />
                </div>
                <div className="p-1.5 bg-[#111111] rounded-xs">
                  <div className="h-2 w-8 bg-white mb-1" />
                  <div className="h-1 w-full bg-white/40" />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
