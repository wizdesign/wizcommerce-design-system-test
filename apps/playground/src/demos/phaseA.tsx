import {
  WizBadge, WizButton, WizDivider, WizKeyValueRow, WizTab, WizTooltip,
  PlusIcon, ListViewIcon, GridViewIcon,
  type WizButtonVariant, type WizBadgeColor, type WizBadgeType, type WizTabVariant,
} from "@wizcommerce/ui";
import { Row } from "../layout";

const BTN: WizButtonVariant[] = ["black", "black-outlined", "error-outlined", "white-outlined", "text", "wizpilot", "wizpilot-ask", "wizpilot-summarize"];
export function ButtonDemo() {
  return (
    <>
      {BTN.map((v) => {
        const row = (
          <Row key={v} label={v}>
            {(["sm", "md", "lg"] as const).map((sz) => (
              <WizButton key={sz} variant={v} size={sz}>{v.startsWith("wizpilot-") ? undefined : "Button"}</WizButton>
            ))}
            <WizButton variant={v} disabled>{v.startsWith("wizpilot-") ? undefined : "Disabled"}</WizButton>
            <WizButton variant={v} loading>{v.startsWith("wizpilot-") ? undefined : "Button"}</WizButton>
          </Row>
        );
        return v === "white-outlined" ? <div key={v} className="onBold">{row}</div> : row;
      })}
      <Row label="icon only">
        {(["sm", "md", "lg"] as const).map((sz) => (
          <WizButton key={sz} size={sz} iconOnly aria-label="Add"><PlusIcon /></WizButton>
        ))}
        {(["sm", "md", "lg"] as const).map((sz) => (
          <WizButton key={"o" + sz} variant="black-outlined" size={sz} iconOnly aria-label="Add"><PlusIcon /></WizButton>
        ))}
      </Row>
      <Row label="icons">
        <WizButton size="md" iconLeft={<PlusIcon />}>Add to order</WizButton>
        <WizButton size="md" variant="black-outlined" iconRight={<PlusIcon />}>Add</WizButton>
      </Row>
    </>
  );
}

const COLORS: WizBadgeColor[] = ["green", "red", "yellow", "purple", "blue", "neutral", "orange"];
const TYPES: WizBadgeType[] = ["filled", "outlined", "inline", "indicator"];
export function BadgeDemo() {
  return (
    <>
      {COLORS.map((c) => (
        <Row key={c} label={c}>
          {TYPES.map((t) => (
            <WizBadge key={t} type={t} color={c} infoIcon>Label</WizBadge>
          ))}
          {TYPES.map((t) => (
            <WizBadge key={"md" + t} type={t} color={c} size="md" infoIcon>Label</WizBadge>
          ))}
        </Row>
      ))}
      <Row label="neutral-inverse">
        <WizBadge color="neutral-inverse" infoIcon>Label</WizBadge>
        <WizBadge color="neutral-inverse" size="md" infoIcon>Label</WizBadge>
      </Row>
      <Row label="squared / leading">
        <WizBadge shape="squared" infoIcon iconPosition="leading">Label</WizBadge>
        <WizBadge shape="squared" color="red" size="md" infoIcon iconPosition="leading">Label</WizBadge>
        <WizBadge type="outlined" color="blue" infoIcon iconPosition="leading">Label</WizBadge>
        <WizBadge type="indicator" color="purple">No icon</WizBadge>
      </Row>
    </>
  );
}

export function DividerDemo() {
  return (
    <>
      <Row label="horizontal"><div style={{ width: 320 }}><WizDivider /></div></Row>
      <Row label="vertical"><div style={{ display: "flex", height: 100 }}><WizDivider orientation="vertical" /></div></Row>
    </>
  );
}

const TABV: WizTabVariant[] = ["chip", "underline", "chip-rounded", "chip-square", "segment", "segment-icon", "segment-small"];
export function TabDemo() {
  return (
    <>
      {TABV.map((v) => (
        <Row key={v} label={v}>
          {(["inactive", "active", "disabled"] as const).map((st) => (
            <WizTab
              key={st}
              role="button"
              variant={v}
              selected={st === "active"}
              disabled={st === "disabled"}
              icon={st === "active" ? <GridViewIcon /> : <ListViewIcon />}
              aria-label={v === "segment-icon" ? (st === "active" ? "Grid view" : "List view") : undefined}
            >
              Tab1
            </WizTab>
          ))}
        </Row>
      ))}
      <Row label="extras">
        <WizTab role="button" chevron>Filters</WizTab>
        <WizTab role="button" variant="underline" count={3} badge="alert">Quotes</WizTab>
        <WizTab role="button" variant="underline" count={12} badge="count">Drafts</WizTab>
      </Row>
    </>
  );
}

export function TooltipDemo() {
  return (
    <Row label="sm / md / lg">
      {(["sm", "md", "lg"] as const).map((sz) => (
        <WizTooltip key={sz} content="This is a tooltip" size={sz} delay={0}>
          <WizButton variant="black-outlined" size="sm">Hover {sz}</WizButton>
        </WizTooltip>
      ))}
    </Row>
  );
}

export function KeyValueRowDemo() {
  return (
    <dl style={{ margin: 0, maxWidth: 480 }}>
      <WizKeyValueRow label="Property name" value="Value" />
    </dl>
  );
}
