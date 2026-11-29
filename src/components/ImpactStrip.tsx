import { IMPACT_METRICS } from '../data/studioData';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

export function ImpactStrip() {
  return (
    <section className="w-full bg-surface-container-low/90 border-y border-outline-variant/60 py-10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {IMPACT_METRICS.map((metric) => (
            <StaggerItem
              key={metric.label}
              className="flex flex-col pt-3 border-t border-outline-variant/60"
            >
              <span className="font-display text-2xl text-on-surface font-semibold tracking-tight tabular-nums">
                {metric.value}
              </span>
              <span className="font-mono text-[11px] text-secondary uppercase tracking-wider mt-1">
                {metric.label}
              </span>
              <p className="text-sm text-on-surface-variant mt-1.5 hidden sm:block leading-relaxed">
                {metric.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
