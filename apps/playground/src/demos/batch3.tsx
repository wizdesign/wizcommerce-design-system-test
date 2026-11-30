import { useState } from "react";
import {
  WizCategoryPill, WizFilterDropdown, WizFilterTabItem, WizModeSwitch, WizRadio, WizSizePill, WizStepperDot,
  WizSwitch, WizTreeNode, WizUsageMeter, WizVariantSwatch,
} from "@wizcommerce/ui";
import { Row } from "../layout";

export function UsageMeterDemo() {
  return (
    <div className="grid" style={{ maxWidth: 720 }}>
      <WizUsageMeter state="onTrack" used={2760} plan={6000} cap={7200} aria-label="Credits, on track" />
      <WizUsageMeter state="overPlan" used={6480} plan={6000} cap={7200} aria-label="Credits, over plan" />
      <WizUsageMeter state="paused" used={7200} plan={6000} cap={7200} aria-label="Credits, paused" />
    </div>
  );
}

export function RadioDemo() {
  const [v, setV] = useState("standard");
  return (
    <>
      <Row label="group">
        <div role="radiogroup" aria-label="Shipping" className="row">
          {[["standard", "Standard"], ["express", "Express"], ["pickup", "Pick up"]].map(([val, lab]) => (
            <WizRadio key={val} name="ship" value={val} label={lab} checked={v === val} disabled={val === "pickup"} onChange={() => setV(val)} />
          ))}
        </div>
      </Row>
      <Row label="states">
        <WizRadio name="s1" label="Label" readOnly />
        <WizRadio name="s2" label="Label" checked readOnly />
        <WizRadio name="s3" label="Label" error />
        <WizRadio name="s4" label="Label" disabled />
        <WizRadio name="s5" label="Label" disabled checked readOnly />
        <WizRadio name="s6" aria-label="No label" />
      </Row>
    </>
  );
}

export function CategoryPillDemo() {
  const [sel, setSel] = useState<string[]>(["vanity"]);
  const toggle = (id: string) => setSel((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  return (
    <>
      {(["white", "black"] as const).map((c) =>
        (["round", "square"] as const).map((sh) => (
          <Row key={c + sh} label={`${c} · ${sh}`}>
            <WizCategoryPill label="Bath Vanity Light" color={c} shape={sh} />
            <WizCategoryPill label="Bath Vanity Light" color={c} shape={sh} selected />
            <WizCategoryPill label="Bath Vanity Light" color={c} shape={sh} disabled />
          </Row>
        )),
      )}
      <Row label="interactive">
        <div role="group" aria-label="Categories" className="row">
          {[["chandelier", "Chandelier", 128], ["vanity", "Bath Vanity Light", 30269]].map(([id, l, n]) => (
            <WizCategoryPill key={id as string} label={l as string} count={n as number} selected={sel.includes(id as string)}
              onClick={() => toggle(id as string)} onRemove={sel.includes(id as string) ? () => toggle(id as string) : undefined} />
          ))}
        </div>
      </Row>
    </>
  );
}

const OPTIONS = ["Under $50", "$50 – $100", "$100 – $250", "Over $250"];
export function FilterDropdownDemo() {
  const [v, setV] = useState<string | null>(null);
  return (
    <>
      {(["square", "round"] as const).map((variant) => (
        <Row key={variant} label={variant}>
          {(["sm", "md", "lg"] as const).map((sz) => <WizFilterDropdown key={sz} variant={variant} size={sz} label="Name of Filter" />)}
          <WizFilterDropdown variant={variant} label="Name of Filter" selected />
          <WizFilterDropdown variant={variant} label="Name of Filter" disabled />
        </Row>
      ))}
      <Row label="with menu">
        <WizFilterDropdown size="md" label={v ?? "Price"} selected={v !== null} value={v} options={OPTIONS} onSelect={setV} />
      </Row>
    </>
  );
}

export function FilterTabItemDemo() {
  const [a, setA] = useState("quick");
  const groups = [["quick", "Quick Filters", 1], ["category", "Category", 3], ["price", "Price", 0], ["brand", "Brand", 0]] as const;
  return (
    <div role="tablist" aria-orientation="vertical" aria-label="Filters" style={{ width: 200, display: "flex", flexDirection: "column" }}>
      {groups.map(([id, l, n]) => (
        <WizFilterTabItem key={id} label={l} count={n} applied={n > 0} selected={a === id} onClick={() => setA(id)} disabled={id === "brand"} />
      ))}
    </div>
  );
}

export function TreeNodeDemo() {
  const [open, setOpen] = useState<string[]>(["furniture"]);
  const [checked, setChecked] = useState<string[]>([]);
  const t = (list: string[], set: (x: string[]) => void, id: string) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  return (
    <div role="tree" aria-label="Categories">
      <WizTreeNode level={1} label="Furniture" count={812} hasChildren expanded={open.includes("furniture")}
        onToggle={() => t(open, setOpen, "furniture")} checked={checked.includes("furniture")} onCheckedChange={() => t(checked, setChecked, "furniture")}>
        {open.includes("furniture") && (
          <div role="group">
            <WizTreeNode level={2} label="Seating" count={304} hasChildren expanded={open.includes("seating")} tabIndex={-1}
              onToggle={() => t(open, setOpen, "seating")} checked={checked.includes("seating")} onCheckedChange={() => t(checked, setChecked, "seating")}>
              {open.includes("seating") && (
                <div role="group">
                  <WizTreeNode level={3} label="Lounge chairs" count={88} tabIndex={-1} checked={checked.includes("lounge")} onCheckedChange={() => t(checked, setChecked, "lounge")} />
                </div>
              )}
            </WizTreeNode>
          </div>
        )}
      </WizTreeNode>
      <WizTreeNode level={1} label="Gifts" count={1} tabIndex={-1} checked={checked.includes("gifts")} onCheckedChange={() => t(checked, setChecked, "gifts")} />
      <WizTreeNode level={1} label="Archived" count={0} disabled tabIndex={-1} />
    </div>
  );
}

export function SizePillDemo() {
  const [s, setS] = useState("23′ × 23′");
  return (
    <div role="radiogroup" aria-label="Size" className="row">
      {["5′ × 8′", "8′ × 10′", "9′ × 12′", "23′ × 23′"].map((l) => (
        <WizSizePill key={l} label={l} selected={s === l} unavailable={l === "9′ × 12′"} onSelect={() => setS(l)} />
      ))}
      <WizSizePill label="6′ × 9′" disabled />
    </div>
  );
}

export function StepperDotDemo() {
  return (
    <>
      {(["success", "brand"] as const).map((tone) => (
        <Row key={tone} label={tone}>
          {(["upcoming", "active", "completed"] as const).map((st) => <WizStepperDot key={st} status={st} tone={tone} aria-hidden="true" />)}
        </Row>
      ))}
    </>
  );
}

export function SwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <>
      {(["md", "sm"] as const).map((sz) => (
        <Row key={sz} label={sz}>
          <WizSwitch size={sz} checked={on} onCheckedChange={setOn} aria-label={`Live ${sz}`} />
          <WizSwitch size={sz} checked={!on} onCheckedChange={(v) => setOn(!v)} aria-label={`Inverse ${sz}`} />
          <WizSwitch size={sz} checked disabled aria-label="Disabled on" />
          <WizSwitch size={sz} checked={false} disabled aria-label="Disabled off" />
        </Row>
      ))}
    </>
  );
}

export function ModeSwitchDemo() {
  const [sel, setSel] = useState(false);
  return (
    <>
      {(["filled", "light"] as const).map((v) => (
        <Row key={v} label={v}>
          <WizModeSwitch variant={v} checked={sel} onChange={setSel} aria-label="Select mode" />
          <WizModeSwitch variant={v} checked={!sel} onChange={(x) => setSel(!x)} aria-label="Select mode (inverse)" />
          <WizModeSwitch variant={v} checked={false} disabled aria-label="Select mode disabled" />
        </Row>
      ))}
    </>
  );
}

const IMG = "./samples/lighting-1.jpg";
export function VariantSwatchDemo() {
  const [f, setF] = useState("a");
  return (
    <>
      {(["sm", "md", "lg"] as const).map((sz) => (
        <Row key={sz} label={sz}>
          <div role="radiogroup" aria-label={`Finish ${sz}`} className="row" style={{ alignItems: "flex-start" }}>
            <WizVariantSwatch size={sz} src={IMG} label="Champagne" selected={f === "a"} onSelect={() => setF("a")} />
            <WizVariantSwatch size={sz} src={IMG} label="Nickel" selected={f === "b"} onSelect={() => setF("b")} />
            <WizVariantSwatch size={sz} src={IMG} label="Bronze" unavailable />
            <WizVariantSwatch size={sz} content="color" swatch="#8a2fc8" label="Plum" />
            <WizVariantSwatch size={sz} content="color" swatch="#8a2fc8" label="Plum" unavailable />
            <WizVariantSwatch size={sz} content="text" label="Variant name" caption="Label" />
            <WizVariantSwatch size={sz} content="text" label="Variant name" caption="Label" selected />
            <WizVariantSwatch size={sz} content="text" label="Variant name" caption="Label" unavailable />
          </div>
        </Row>
      ))}
    </>
  );
}
