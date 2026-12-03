import {
  ActivityIcon,
  BellIcon,
  ClipboardListIcon,
  CloudCheckIcon,
  HistoryIcon,
  LayersIcon,
  ListFilterIcon,
  LockIcon,
  PaperclipIcon,
  ScaleIcon,
  SmartphoneIcon,
  TagIcon,
  type IconProps,
} from "~/components/icons";
import type { LandingIcon } from "~/app/landing/_types/landing-copy";
import type { ComponentType } from "react";

/** The icon each copy item names, drawn inline beside its heading. */
export const LANDING_ICONS: Record<LandingIcon, ComponentType<IconProps>> = {
  activity: ActivityIcon,
  bell: BellIcon,
  clipboard: ClipboardListIcon,
  cloud: CloudCheckIcon,
  history: HistoryIcon,
  layers: LayersIcon,
  "list-filter": ListFilterIcon,
  lock: LockIcon,
  paperclip: PaperclipIcon,
  scale: ScaleIcon,
  smartphone: SmartphoneIcon,
  tag: TagIcon,
};
