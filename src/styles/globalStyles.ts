import { StyleSheet } from "react-native";
import { COLORS, FONT_SIZES, RADIUS, SPACING } from "../constants/theme";

// Styles shared by many screens (Repetition).
export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    padding: SPACING.large,
    backgroundColor: COLORS.background,
  },
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.large,
    borderRadius: RADIUS,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: SPACING.small,
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: FONT_SIZES.body,
    textAlign: "center",
    marginBottom: SPACING.large,
    color: COLORS.grey,
  },
  label: {
    fontSize: FONT_SIZES.body,
    fontWeight: "bold",
    marginBottom: SPACING.small,
    color: COLORS.text,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS,
    padding: SPACING.medium,
    marginBottom: SPACING.medium,
    fontSize: FONT_SIZES.body,
    color: COLORS.text,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.medium,
    borderRadius: RADIUS,
    alignItems: "center",
    marginBottom: SPACING.small,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.body,
    fontWeight: "bold",
  },
  linkText: {
    color: COLORS.primary,
    textAlign: "center",
    fontSize: FONT_SIZES.body,
    fontWeight: "bold",
    marginTop: SPACING.small,
  },
  errorText: {
    color: COLORS.danger,
    backgroundColor: COLORS.dangerLight,
    padding: SPACING.small,
    borderRadius: RADIUS,
    marginBottom: SPACING.medium,
    textAlign: "center",
  },
  successText: {
    color: COLORS.success,
    backgroundColor: COLORS.successLight,
    padding: SPACING.small,
    borderRadius: RADIUS,
    marginBottom: SPACING.medium,
    textAlign: "center",
  },
});