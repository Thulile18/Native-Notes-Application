// Every colour, space and size lives here, so all screens look the same.

export const COLORS = {
  background: "#f3f4f6",
  card: "#ffffff",
  primary: "#1d4ed8",
  primaryLight: "#dbeafe",
  text: "#111827",
  grey: "#4b5563",
  white: "#ffffff",
  border: "#d1d5db",
  danger: "#b91c1c",
  dangerLight: "#fee2e2",
  success: "#15803d",
  successLight: "#dcfce7",
};

// Each category gets its own colour (used on note cards and category buttons)
export const CATEGORY_COLORS: { [key: string]: string } = {
  Work: "#1d4ed8",
  Study: "#15803d",
  Personal: "#7e22ce",
};

export const SPACING = {
  small: 8,
  medium: 16,
  large: 24,
};

export const FONT_SIZES = {
  small: 12,
  body: 16,
  subtitle: 20,
  title: 28,
};

export const RADIUS = 10;

export const CATEGORIES = ["Work", "Study", "Personal"];

export const STORAGE_KEYS = {
  users: "users",
  currentUserId: "currentUserId",
  notes: "notes",
};
