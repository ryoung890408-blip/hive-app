import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, MessageCircle } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { HiveChip } from "../../components/HiveChip";
import { PostCard } from "../../components/PostCard";
import { posts, hives } from "../../data/mock";

const FILTERS = [
  { label: "All", emoji: undefined },
  ...hives.slice(0, 5).map((h) => ({ label: h.name, emoji: h.emoji })),
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 12,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "800",
            color: Colors.primary[500],
          }}
        >
          Hive
        </Text>
        <View style={{ flexDirection: "row", gap: 16 }}>
          <Pressable>
            <Bell size={22} color={Colors.text.secondary} />
          </Pressable>
          <Pressable>
            <MessageCircle size={22} color={Colors.text.secondary} />
          </Pressable>
        </View>
      </View>

      {/* Hive Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 12,
          gap: 8,
        }}
      >
        {FILTERS.map((filter) => (
          <HiveChip
            key={filter.label}
            label={filter.label}
            emoji={filter.emoji}
            active={activeFilter === filter.label}
            onPress={() => setActiveFilter(filter.label)}
          />
        ))}
      </ScrollView>

      {/* Posts Feed */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
