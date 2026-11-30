import { useState } from "react";
import {
  WizActionChip, WizAvatar, WizCalendarDay, WizCheckbox, WizWeekDay,
  type WizActionChipAction, type WizAvatarColor,
} from "@wizcommerce/ui";
import { Row } from "../layout";

const SIZES = ["md", "xs", "sm", "lg"] as const;
export function AvatarDemo() {
  return (
    <>
      {(["green", "red", "yellow", "purple", "blue"] as WizAvatarColor[]).map((c) => (
        <Row key={c} label={c}>
          {SIZES.map((sz) => <WizAvatar key={sz} name="Tanya Thomas" size={sz} color={c} />)}
        </Row>
      ))}
      <Row label="icon">{SIZES.map((sz) => <WizAvatar key={sz} size={sz} aria-label="Unassigned" />)}</Row>
      <Row label="image">
        {SIZES.map((sz) => (
          <WizAvatar key={sz} size={sz} name="Sample person"
            src={`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="%23bbb"/><circle cx="5" cy="4" r="2" fill="%23777"/><rect x="2" y="7" width="6" height="4" rx="2" fill="%23777"/></svg>').replace(/%2523/g, "%23")}`} />
        ))}
      </Row>
    </>
  );
}

const ACTIONS: WizActionChipAction[] = ["view-similar", "add-note", "variants"];
export function ActionChipDemo() {
  const [sel, setSel] = useState(false);
  return (
    <>
      {ACTIONS.map((a) => (
        <Row key={a} label={a}>
          <WizActionChip action={a} />
          <WizActionChip action={a} size="md" />
          <WizActionChip action={a} size="md" iconOnly aria-label={a} />
          <WizActionChip action={a} selected={a === "add-note" ? sel : true} onClick={() => setSel((v) => !v)} />
          <WizActionChip action={a} disabled />
          <WizActionChip action={a} trailingIcon leadingIcon={false} />
          <WizActionChip action={a} size="md" trailingIcon />
        </Row>
      ))}
    </>
  );
}

export function CheckboxDemo() {
  const [v, setV] = useState(true);
  return (
    <>
      {(["orange", "black"] as const).map((c) => (
        <Row key={c} label={c}>
          <WizCheckbox color={c} label="Label" />
          <WizCheckbox color={c} label="Label" checked={v} onChange={(e) => setV(e.target.checked)} />
          <WizCheckbox color={c} label="Label" indeterminate readOnly />
          <WizCheckbox color={c} label="Label" disabled />
          <WizCheckbox color={c} label="Label" disabled checked readOnly />
          <WizCheckbox color={c} label="Label" error />
          <WizCheckbox color={c} aria-label="No label" defaultChecked />
        </Row>
      ))}
    </>
  );
}

export function WeekDayDemo() {
  const [sel, setSel] = useState(2);
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  return (
    <>
      <Row label="interactive">
        <div role="listbox" aria-label="Delivery day" style={{ display: "flex", gap: "var(--wc-spacing-1)" }}>
          {days.map((d, i) => (
            <WizWeekDay key={d} weekday={d} date={26 + i - 30 > 0 ? 26 + i - 30 : 26 + i} selected={i === sel} isToday={i === 2} disabled={i === 6} onSelect={() => setSel(i)} />
          ))}
        </div>
      </Row>
      <Row label="states">
        <div role="listbox" aria-label="States" style={{ display: "flex", gap: "var(--wc-spacing-2)" }}>
          <WizWeekDay weekday="SUN" date="26" />
          <WizWeekDay weekday="SUN" date="26" selected />
          <WizWeekDay weekday="SUN" date="26" isToday />
          <WizWeekDay weekday="SUN" date="26" disabled />
          <WizWeekDay weekday="SUN" date="26" isToday selected />
        </div>
      </Row>
    </>
  );
}

export function CalendarDayDemo() {
  return (
    <Row label="states">
      <div style={{ display: "flex" }}>
        <WizCalendarDay day={12} />
        <WizCalendarDay day={12} today />
        <WizCalendarDay day={12} range="start" />
        <WizCalendarDay day={12} today selected />
        <WizCalendarDay day={12} range="end" />
        <WizCalendarDay day={12} range="in" />
        <WizCalendarDay day={12} selected />
        <WizCalendarDay day={12} disabled />
        <WizCalendarDay day={12} outsideMonth />
      </div>
    </Row>
  );
}
