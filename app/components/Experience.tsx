import React from 'react';
import { experience } from '@/data/profile';

function highlightTokens(
  text: string,
  tokens: Array<{ match: string; className: string }>
): React.ReactNode {
  const escaped = tokens.map((t) => t.match.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const token = tokens.find((t) => t.match === part);
    if (token) {
      return (
        <span key={idx} className={token.className}>
          {part}
        </span>
      );
    }
    return part;
  });
}

export function Experience() {
  return (
    <section id="experience" className="section-container section-spacing border-t border-geist-border">
      <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-10">
        {experience.title}
      </p>
      <div className="max-w-[780px] space-y-10">
        {experience.roles.map((role, i) => (
          <div
            key={i}
            className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-[1.5px] before:h-[calc(100%-8px)] before:bg-gradient-to-b before:from-white/50 before:via-[#FE5000]/75 before:to-white/10"
          >
            <div className="absolute left-[-3.5px] top-1.5 w-[8px] h-[8px] rounded-full bg-[#FE5000] shadow-[0_0_12px_rgba(254,80,0,0.85)] ring-2 ring-white/30" />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
              <h3 className="heading-3 text-geist-fg">
                {role.title}
                {role.promoted && (
                  <span className="inline-flex items-center text-[10px] sm:text-[11px] font-semibold text-white ml-2 uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#FE5000] shadow-[0_0_16px_rgba(254,80,0,0.55)] align-text-bottom">
                    ▲ Promoted
                  </span>
                )}
              </h3>
              <span className="text-[13px] text-geist-fg-tertiary whitespace-nowrap">{role.period}</span>
            </div>
            <p className="text-[14px] text-geist-fg-secondary font-medium mb-4">
              {role.company}
              {role.location && <span className="text-geist-fg-tertiary font-normal"> — {role.location}</span>}
            </p>
            <ul className="space-y-2.5">
              {role.highlights.map((item, j) => {
                const isPitchbooks = item.startsWith('Institutional Pitchbooks & Client Presentations:');
                const isLifecycle = item.startsWith('Content Lifecycle & Findability Governance:');

                const parts = item.split(':');
                const hasHighlight = parts.length > 1;
                const prefix = hasHighlight ? parts[0] : '';
                const body = hasHighlight ? parts.slice(1).join(':') : item;

                if (isPitchbooks) {
                  return (
                    <li
                      key={j}
                      className="text-[14px] leading-relaxed text-geist-fg-secondary bg-[#FE5000]/[0.07] border border-geist-border border-l-2 border-l-[#FE5000] rounded-md px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    >
                      <strong className="font-semibold text-geist-fg">{prefix}:</strong>
                      {highlightTokens(body, [
                        { match: '30+', className: 'font-semibold text-[#FF8A4C]' },
                        { match: '20+', className: 'font-semibold text-[#FF8A4C]' },
                        { match: 'zero-defect accuracy', className: 'font-semibold text-geist-fg underline decoration-[#FE5000]/70 underline-offset-2' },
                      ])}
                    </li>
                  );
                }

                if (isLifecycle) {
                  return (
                    <li
                      key={j}
                      className="text-[14px] leading-relaxed text-geist-fg-secondary bg-white/[0.03] border border-geist-border border-l-2 border-l-[#FE5000] rounded-md px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    >
                      <strong className="font-semibold text-geist-fg">{prefix}:</strong>
                      {highlightTokens(body, [
                        { match: 'TeamSites', className: 'px-1.5 py-0.5 mx-0.5 rounded bg-[#FE5000]/15 text-[#FF8A4C] border border-[#FE5000]/30 font-medium text-[12.5px]' },
                        { match: 'Library', className: 'px-1.5 py-0.5 mx-0.5 rounded bg-[#FE5000]/15 text-[#FF8A4C] border border-[#FE5000]/30 font-medium text-[12.5px]' },
                        { match: 'Content Profiles', className: 'px-1.5 py-0.5 mx-0.5 rounded bg-white/[0.08] text-geist-fg border border-white/15 font-medium text-[12.5px]' },
                        { match: 'DocCenter', className: 'px-1.5 py-0.5 mx-0.5 rounded bg-white/[0.08] text-geist-fg border border-white/15 font-medium text-[12.5px]' },
                      ])}
                    </li>
                  );
                }

                return (
                  <li
                    key={j}
                    className="text-[14px] leading-relaxed text-geist-fg-secondary pl-4 relative before:absolute before:left-0 before:top-[10px] before:w-[4px] before:h-[4px] before:rounded-full before:bg-[#FE5000]/70"
                  >
                    {hasHighlight ? (
                      <>
                        <strong className="font-semibold text-geist-fg">{prefix}:</strong>
                        {body}
                      </>
                    ) : (
                      item
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
