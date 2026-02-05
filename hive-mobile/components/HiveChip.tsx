import React from "react";
import { Pressable, Text } from "react-native";
import { Colors } from "../constants/colors";

interface HiveChipProps {
  label: string;
  emoji?: string;
  active?: boolean;
  onPress?: () => void;
}

export function HiveChip({ label, emoji, active = false, onPress }: HiveChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: active ? Colors.primary[500] : Colors.border.default,
        backgroundColor: active ? "rgba(245, 158, 11, 0.15)" : Colors.bg.secondary,
      }}
    >
      {emoji && <Text style={{ fontSize: 13 }}>{emoji}</Text>}
      <Text
        style={{
          color: active ? Colors.primary[500] : Colors.text.secondary,
          fontSize: 13,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
