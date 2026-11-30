import type { ComponentType } from "react";
import { ActionChipDemo, AvatarDemo, CalendarDayDemo, CheckboxDemo, WeekDayDemo } from "./batch1";
import { GraphLinesDemo, ImageDemo, InputDemo, ProgressBarDemo, StatusIconDemo } from "./batch2";
import {
  CategoryPillDemo, FilterDropdownDemo, FilterTabItemDemo, ModeSwitchDemo, RadioDemo, SizePillDemo, StepperDotDemo,
  SwitchDemo, TreeNodeDemo, UsageMeterDemo, VariantSwatchDemo,
} from "./batch3";
import { BadgeDemo, ButtonDemo, DividerDemo, KeyValueRowDemo, TabDemo, TooltipDemo } from "./phaseA";

export interface AtomEntry { name: string; figmaId: string; Demo: ComponentType }

// Order follows the brief's inventory table.
export const ATOMS: AtomEntry[] = [
  { name: "WizAvatar", figmaId: "720:27", Demo: AvatarDemo },
  { name: "WizBadge", figmaId: "736:13", Demo: BadgeDemo },
  { name: "WizActionChip", figmaId: "763:3603", Demo: ActionChipDemo },
  { name: "WizButton", figmaId: "440:99", Demo: ButtonDemo },
  { name: "WizCheckbox", figmaId: "694:14", Demo: CheckboxDemo },
  { name: "WizWeekDay", figmaId: "54435:34741", Demo: WeekDayDemo },
  { name: "WizCalendarDay", figmaId: "59261:606835", Demo: CalendarDayDemo },
  { name: "WizDivider", figmaId: "819:7", Demo: DividerDemo },
  { name: "GraphLines", figmaId: "54179:419659", Demo: GraphLinesDemo },
  { name: "WizImage", figmaId: "1103:80", Demo: ImageDemo },
  { name: "WizInput", figmaId: "456:253", Demo: InputDemo },
  { name: "WizKeyValueRow", figmaId: "60540:178228", Demo: KeyValueRowDemo },
  { name: "WizProgressBar", figmaId: "820:11", Demo: ProgressBarDemo },
  { name: "WizStatusIcon", figmaId: "59795:584232", Demo: StatusIconDemo },
  { name: "WizUsageMeter", figmaId: "59230:590903", Demo: UsageMeterDemo },
  { name: "WizRadio", figmaId: "695:11", Demo: RadioDemo },
  { name: "WizCategoryPill", figmaId: "697:33", Demo: CategoryPillDemo },
  { name: "WizFilterDropdown", figmaId: "53033:126393", Demo: FilterDropdownDemo },
  { name: "WizFilterTabItem", figmaId: "56119:404910", Demo: FilterTabItemDemo },
  { name: "WizTreeNode", figmaId: "55929:377991", Demo: TreeNodeDemo },
  { name: "WizSizePill", figmaId: "1017:6", Demo: SizePillDemo },
  { name: "WizStepperDot", figmaId: "53579:577402", Demo: StepperDotDemo },
  { name: "WizSwitch", figmaId: "892:9", Demo: SwitchDemo },
  { name: "WizModeSwitch", figmaId: "59928:505674", Demo: ModeSwitchDemo },
  { name: "WizTab", figmaId: "878:9", Demo: TabDemo },
  { name: "WizTooltip", figmaId: "58133:2922", Demo: TooltipDemo },
  { name: "WizVariantSwatch", figmaId: "1016:8", Demo: VariantSwatchDemo },
];
