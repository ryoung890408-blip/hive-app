import React from "react";
import { View, Pressable, Text, Platform } from "react-native";
import { Home, Compass, PlusSquare, Bell, User } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Gradients } from "../constants/colors";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const TAB_ICONS = [Home, Compass, PlusSquare, Bell, User] as const;
const TAB_LABELS = ["Home", "Explore", "Create", "Alerts", "Profile"] as const;

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "rgba(17,17,17,0.95)",
        borderTopWidth: 1,
        borderTopColor: "#1f1f1f",
        paddingBottom: Platform.OS === "ios" ? 24 : 8,
        paddingTop: 8,
        paddingHorizontal: 8,
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const Icon = TAB_ICONS[index];
        const label = TAB_LABELS[index];
        const isCreate = index === 2;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (isCreate) {
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 4,
              }}
            >
              <LinearGradient
                colors={[Gradients.primary[0], Gradients.primary[1]]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PlusSquare size={22} color="#fff" />
              </LinearGradient>
            </Pressable>
          );
        }

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 4,
              gap: 2,
            }}
          >
            <Icon
              size={22}
              color={isFocused ? Colors.primary[500] : Colors.text.muted}
            />
            <Text
              style={{
                color: isFocused ? Colors.primary[500] : Colors.text.muted,
                fontSize: 10,
                fontWeight: isFocused ? "600" : "500",
              }}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
