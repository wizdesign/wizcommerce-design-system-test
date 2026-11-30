import { useEffect, useState } from "react";
import {
  WizGraphLines, WizImage, WizInput, WizProgressBar, WizStatusIcon, SearchIcon, EyeIcon,
  type WizImageType,
} from "@wizcommerce/ui";
import { Row } from "../layout";

const SAMPLE = "./samples/lighting-1.jpg";

export function GraphLinesDemo() {
  return (
    <>
      {(["up", "flat", "down"] as const).map((t) => (
        <Row key={t} label={t}>
          {(["accent", "neutral", "positive", "negative"] as const).map((tone) => (
            <WizGraphLines key={tone} trend={t} tone={tone} aria-hidden="true" />
          ))}
        </Row>
      ))}
    </>
  );
}

const TYPES: WizImageType[] = ["thumbnail", "row", "category-card", "card", "wizpilot-card"];
export function ImageDemo() {
  return (
    <>
      <Row label="types">
        {TYPES.map((t) => <WizImage key={t} type={t} src={SAMPLE} alt="Pendant lamp" />)}
      </Row>
      <Row label="bordered / empty">
        <WizImage type="row" src={SAMPLE} alt="Pendant lamp" bordered />
        <WizImage type="thumbnail" alt="" />
        <WizImage type="row" alt="" bordered />
        <WizImage type="category-card" alt="" />
      </Row>
    </>
  );
}

export function InputDemo() {
  const [v, setV] = useState("");
  return (
    <>
      {(["outlined", "filled"] as const).map((variant) => (
        <div key={variant} className="grid">
          {(["above", "inline"] as const).map((lp) => (
            <Row key={lp} label={`${variant} · ${lp}`}>
              <WizInput variant={variant} labelPlacement={lp} label="Label" placeholder="Placeholder" />
              <WizInput variant={variant} labelPlacement={lp} label="Label" defaultValue="Input value" />
              <WizInput variant={variant} labelPlacement={lp} label="Label" defaultValue="Input value" error helperText="Helper text" />
              <WizInput variant={variant} labelPlacement={lp} label="Label" defaultValue="Input value" disabled />
              <WizInput variant={variant} labelPlacement={lp} label="Label" defaultValue="Input value" readOnly />
            </Row>
          ))}
        </div>
      ))}
      <Row label="sizes + icons">
        <WizInput label="Search" size="sm" placeholder="Search products" leadingIcon={<SearchIcon />} value={v} onChange={(e) => setV(e.target.value)} />
        <WizInput label="Company" size="md" placeholder="Hollis & Co." helperText="Shown on invoices" />
        <WizInput label="Password" size="lg" type="password" defaultValue="secret" trailingIcon={<EyeIcon aria-hidden="true" />} />
      </Row>
    </>
  );
}

export function ProgressBarDemo() {
  const [p, setP] = useState(20);
  useEffect(() => { const t = setInterval(() => setP((x) => (x >= 100 ? 0 : x + 10)), 800); return () => clearInterval(t); }, []);
  return (
    <>
      {(["default", "warning", "critical", "brand"] as const).map((v, i) => (
        <Row key={v} label={v}>
          <div style={{ width: 320 }}><WizProgressBar variant={v} value={[90, 62, 97, 90][i]} aria-label={`${v} progress`} /></div>
          <div style={{ width: 214 }}><WizProgressBar variant={v} size="sm" value={[90, 56, 95, 90][i]} aria-label={`${v} progress small`} /></div>
        </Row>
      ))}
      <Row label="live"><div style={{ width: 320 }}><WizProgressBar variant="brand" value={p} aria-label="Import" /></div></Row>
    </>
  );
}

export function StatusIconDemo() {
  return (
    <Row label="states">
      <WizStatusIcon status="success" />
      <WizStatusIcon status="loading" />
      <WizStatusIcon status="error" />
    </Row>
  );
}
