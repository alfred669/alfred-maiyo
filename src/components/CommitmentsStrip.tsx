import React from 'react';
import { COMMITMENTS, CommitmentItem } from '../data/agendaData';
import { useCountUp, useInView } from '../hooks/useInView';

interface CommitmentsStripProps {
  onSelectPillar: (pillarNumber: number) => void;
}

const CommitmentMetric: React.FC<{
  item: CommitmentItem;
  active: boolean;
  onSelectPillar: (pillarNumber: number) => void;
}> = ({ item, active, onSelectPillar }) => {
  const currentValue = useCountUp(item.target, active, 1150);
  const formatted = currentValue.toLocaleString('en-US');

  return (
    <button
      type="button"
      onClick={() => onSelectPillar(item.pillarNumber)}
      className="group text-left bg-white border border-[#E4E2DC] rounded-xl p-5 transition-all duration-200 hover:border-[#14532D]/40 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono font-semibold text-3xl sm:text-4xl tracking-tight text-[#14532D] tabular-nums">
          {formatted}
          {item.suffix ?? ''}
        </span>
        <span className="text-xs font-medium text-[#6B726C] group-hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0">
          Pillar {item.pillarNumber}
        </span>
      </div>
      <p className="mt-2.5 text-sm font-bold text-[#141A16] leading-snug">
        {item.label}
      </p>
      <p className="mt-1 text-xs text-[#4B554E] leading-relaxed">
        {item.description}
      </p>
    </button>
  );
};

export const CommitmentsStrip: React.FC<CommitmentsStripProps> = ({
  onSelectPillar,
}) => {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      aria-labelledby="commitments-heading"
      className="py-10 border-y border-[#E4E2DC] bg-[#F2F5F2]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              Five Signature Commitments
            </p>
            <h2
              id="commitments-heading"
              className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#141A16]"
            >
              Measurable pledges across all four wards
            </h2>
          </div>
          <p className="text-xs text-[#4B554E]">
            Select any commitment to jump directly to its pillar
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COMMITMENTS.map((item) => (
            <CommitmentMetric
              key={item.id}
              item={item}
              active={inView}
              onSelectPillar={onSelectPillar}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
