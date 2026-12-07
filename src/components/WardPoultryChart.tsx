import React from 'react';
import { WARD_POULTRY_ALLOCATIONS } from '../data/agendaData';
import { useInView } from '../hooks/useInView';

export const WardPoultryChart: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const maxGroups = 30;

  return (
    <div
      ref={ref}
      className="mt-4 rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E4E2DC]">
        <div>
          <h4 className="text-sm font-bold text-[#141A16]">
            Ward-by-Ward Poultry Allocation
          </h4>
          <p className="text-xs text-[#4B554E]">
            Organised women&apos;s groups supported across Nandi Hills Constituency
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
          Total: 100 groups
        </span>
      </div>

      <div className="mt-4 space-y-3.5" role="table" aria-label="Ward allocation of 100 women's poultry groups">
        {WARD_POULTRY_ALLOCATIONS.map((row, idx) => {
          const ratio = row.groups / maxGroups;
          return (
            <div
              key={row.ward}
              role="row"
              className="grid grid-cols-[minmax(120px,150px)_1fr_auto] items-center gap-3"
            >
              <span role="cell" className="text-xs sm:text-sm font-semibold text-[#141A16] truncate">
                {row.ward}
              </span>
              <div
                role="cell"
                className="h-3.5 w-full rounded-full bg-[#E4E2DC]/75 overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#14532D] to-[#D97706] origin-left transition-transform duration-700 ease-out"
                  style={{
                    transform: inView ? `scaleX(${ratio})` : 'scaleX(0)',
                    transitionDelay: `${idx * 100}ms`,
                  }}
                />
              </div>
              <span
                role="cell"
                className="font-mono text-xs sm:text-sm font-semibold text-[#141A16] tabular-nums whitespace-nowrap"
              >
                {row.groups} groups
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-[#E4E2DC] flex items-center justify-between text-xs text-[#4B554E]">
        <span>4 Wards Covered · Equitable Distribution</span>
        <span className="font-mono font-semibold text-[#B45309] tabular-nums">
          100% Constituency Coverage
        </span>
      </div>
    </div>
  );
};
