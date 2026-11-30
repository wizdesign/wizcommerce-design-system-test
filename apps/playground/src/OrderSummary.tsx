import { useRef, useState, type KeyboardEvent } from "react";
import {
  WizBadge, WizButton, WizDivider, WizKeyValueRow, WizTab, WizTooltip, InfoCircleIcon,
} from "@wizcommerce/ui";

const TABS = [
  { id: "summary", label: "Summary" },
  { id: "items", label: "Items", count: 4 },
  { id: "notes", label: "Notes" },
] as const;

export function OrderSummary() {
  const [active, setActive] = useState<string>("summary");
  const [saving, setSaving] = useState(false);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const i = TABS.findIndex((t) => t.id === active);
    const map: Record<string, number> = { ArrowRight: (i + 1) % TABS.length, ArrowLeft: (i - 1 + TABS.length) % TABS.length, Home: 0, End: TABS.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    setActive(TABS[map[e.key]].id);
    refs.current[map[e.key]]?.focus();
  };

  return (
    <div className="cardWrap">
      <section className="card" aria-labelledby="order-title">
        <div className="cardHead">
          <h2 id="order-title" className="cardTitle wc-text-lg-semibold">Order #10482</h2>
          <WizBadge type="indicator" color="yellow">Pending</WizBadge>
        </div>

        <div role="tablist" aria-label="Order" className="tablist" onKeyDown={onKeyDown}>
          {TABS.map((t, i) => (
            <WizTab
              key={t.id}
              ref={(el) => { refs.current[i] = el; }}
              id={`tab-${t.id}`}
              aria-controls={`panel-${t.id}`}
              variant="chip"
              selected={active === t.id}
              tabIndex={active === t.id ? 0 : -1}
              count={"count" in t ? t.count : undefined}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </WizTab>
          ))}
        </div>

        <div id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="panel" tabIndex={0}>
          {active === "summary" && (
            <>
              <dl>
                <WizKeyValueRow label="Subtotal" value="$1,240.00" />
                <WizKeyValueRow label="Shipping" value="$32.50" />
                <WizKeyValueRow
                  label={
                    <span className="row" style={{ gap: "var(--wc-spacing-1)" }}>
                      Tax
                      <WizTooltip content="8.25% sales tax, CA" size="sm" delay={300}>
                        <WizButton variant="text" size="sm" iconOnly aria-label="About tax">
                          <InfoCircleIcon />
                        </WizButton>
                      </WizTooltip>
                    </span>
                  }
                  value="$102.30"
                />
              </dl>
              <WizDivider />
              <dl>
                <WizKeyValueRow className="totalRow" label="Total" value="$1,374.80" />
              </dl>
            </>
          )}
          {active === "items" && <p className="muted wc-text-sm-regular">4 items · 2 cartons</p>}
          {active === "notes" && <p className="muted wc-text-sm-regular">Deliver to loading dock B.</p>}
        </div>

        <div className="actions">
          <WizButton variant="text" size="md">Save draft</WizButton>
          <WizButton
            variant="black"
            size="md"
            loading={saving}
            onClick={() => { setSaving(true); setTimeout(() => setSaving(false), 1500); }}
          >
            Place order
          </WizButton>
        </div>
      </section>
    </div>
  );
}
