import type { ReactNode } from "react";
export function AtomSection({ name, figmaId, children }: { name: string; figmaId: string; children: ReactNode }) {
  return (
    <section className="atom" id={name} aria-labelledby={`h-${name}`}>
      <div className="atomHead">
        <h2 id={`h-${name}`} className="wc-text-xl-semibold">{name}</h2>
        <span className="muted wc-mono-xs-regular">Figma {figmaId}</span>
      </div>
      <div className="compare">
        <div className="pane">
          <span className="paneLabel wc-text-xs-medium">React</span>
          <div className="grid">{children}</div>
        </div>
        <div className="pane ref">
          <span className="paneLabel wc-text-xs-medium">Figma</span>
          <img src={`./figma/${name}.png`} alt={`${name} variants in Figma`} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="gridRow">
      <span className="rowLabel wc-text-xs-regular">{label}</span>
      {children}
    </div>
  );
}

