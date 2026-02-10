import { StyleSheet } from "react-native";
import { spacing } from "./spacing";

export function createGlobalStyles(colors) {
  return StyleSheet.create({

    screen: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.md
    },

    title: {
      fontSize: 22,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: spacing.sm
    },

    text: {
      fontSize: 16,
      color: colors.text,
      marginBottom: spacing.xs
    },

    card: {
      backgroundColor: colors.card,
      padding: spacing.md,
      borderRadius: 12,
      marginBottom: spacing.sm
    },

    button: {
      backgroundColor: colors.primary,
      padding: spacing.md,
      borderRadius: 10,
      alignItems: "center",
      marginTop: spacing.sm
    },

    buttonText: {
      color: "#FFF",
      fontWeight: "bold"
    },
     
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: spacing.md,
      marginBottom: spacing.sm,
      color: colors.text
    },

    actionButton: {
      backgroundColor: "#2563eb",
      padding: spacing.md,
      borderRadius: 10,
      marginTop: spacing.sm,
      alignItems: "center",
    },

    actionText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: spacing.md
    },

    logo: {
      fontSize: 32,
      fontWeight: "bold",
      color: colors.text
    },

    subtitle: {
      fontSize: 14,
      opacity: 0.7,
      color: colors.text
    },

    sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: spacing.sm
    }

  });
}

