import React from "react";
import { Text, Pressable, ViewStyle, TextStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Gradients, Colors } from "../constants/colors";

type ButtonVariant = "primary" | "pill" | "outline" | "social";

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  style,
  textStyle,
  fullWidth = false,
}: ButtonProps) {
  if (variant === "primary") {
    return (
      <Pressable onPress={onPress} style={[fullWidth && { width: "100%" }, style]}>
        <LinearGradient
          colors={[Gradients.primary[0], Gradients.primary[1]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text style={[{ color: "#fff", fontSize: 16, fontWeight: "700" }, textStyle]}>
            {title}
          </Text>
        </LinearGradient>
      </Pressable>
    );
  }

  if (variant === "pill") {
    return (
      <Pressable
        onPress={onPress}
        style={[
          {
            paddingVertical: 8,
            paddingHorizontal: 24,
            borderRadius: 20,
            backgroundColor: Colors.primary[500],
            alignItems: "center",
          },
          style,
        ]}
      >
        <Text style={[{ color: "#fff", fontSize: 14, fontWeight: "600" }, textStyle]}>
          {title}
        </Text>
      </Pressable>
    );
  }

  if (variant === "outline") {
    return (
      <Pressable
        onPress={onPress}
        style={[
          {
            paddingVertical: 8,
            paddingHorizontal: 24,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: Colors.border.default,
            alignItems: "center",
          },
          style,
        ]}
      >
        <Text style={[{ color: Colors.text.primary, fontSize: 14, fontWeight: "600" }, textStyle]}>
          {title}
        </Text>
      </Pressable>
    );
  }

  // social
  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          flex: 1,
          paddingVertical: 14,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: Colors.border.default,
          backgroundColor: Colors.bg.secondary,
          alignItems: "center",
        },
        style,
      ]}
    >
      <Text style={[{ color: Colors.text.primary, fontSize: 15, fontWeight: "600" }, textStyle]}>
        {title}
      </Text>
    </Pressable>
  );
}
