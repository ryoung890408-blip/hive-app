import React from "react";
import { View, Text, Pressable } from "react-native";
import { Colors } from "../constants/colors";
import { formatCount, type Hive } from "../data/mock";

interface HiveCardProps {
  hive: Hive;
  onPress?: () => void;
}

export function HiveCard({ hive, onPress }: HiveCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        backgroundColor: Colors.bg.secondary,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border.default,
        padding: 16,
        alignItems: "center",
        gap: 8,
      }}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          backgroundColor: hive.color + "20",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 24 }}>{hive.emoji}</Text>
      </View>
      <Text
        style={{
          color: Colors.text.primary,
          fontSize: 14,
          fontWeight: "700",
          textAlign: "center",
        }}
        numberOfLines={1}
      >
        {hive.name}
      </Text>
      <Text
        style={{
          color: Colors.text.muted,
          fontSize: 12,
          fontWeight: "500",
        }}
      >
        {formatCount(hive.membersCount)} members
      </Text>
    </Pressable>
  );
}
