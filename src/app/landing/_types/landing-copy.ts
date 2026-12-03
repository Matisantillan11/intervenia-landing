export type LandingIcon =
  | "activity"
  | "bell"
  | "clipboard"
  | "cloud"
  | "history"
  | "layers"
  | "list-filter"
  | "lock"
  | "paperclip"
  | "scale"
  | "smartphone"
  | "tag";

export type LandingItem = { title: string; body: string };

export type LandingIconItem = LandingItem & { icon: LandingIcon };

export type LandingQuestion = { question: string; answer: string };

export type LandingField = { label: string; value: string };
