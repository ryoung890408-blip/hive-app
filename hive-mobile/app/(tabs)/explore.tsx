import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/colors";
import { HiveCard } from "../../components/HiveCard";
import { Button } from "../../components/Button";
import { hives, formatCount } from "../../data/mock";

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const trendingHives = hives.filter((h) => h.trending);

  return (
    <ScrollView
      style={{ flex: 1, paddingTop: insets.top }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text
        style={{
          fontSize: 24,
          fontWeight: "800",
          color: Colors.text.primary,
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 16,
        }}
      >
        Explore
      </Text>

      {/* Search Bar */}
      <Pressable
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: Colors.bg.secondary,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: Colors.border.default,
          marginHorizontal: 20,
          paddingHorizontal: 14,
          paddingVertical: 12,
          marginBottom: 24,
          gap: 10,
        }}
      >
        <Search size={18} color={Colors.text.disabled} />
        <Text style={{ color: Colors.text.disabled, fontSize: 15 }}>
          Search hives, posts, people...
        </Text>
      </Pressable>

      {/* Popular Hives Grid */}
      <Text
        style={{
          fontSize: 17,
          fontWeight: "700",
          color: Colors.text.primary,
          paddingHorizontal: 20,
          marginBottom: 12,
        }}
      >
        Popular Hives
      </Text>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          paddingHorizontal: 16,
          gap: 10,
          marginBottom: 28,
        }}
      >
        {hives.slice(0, 6).map((hive) => (
          <View key={hive.id} style={{ width: "47%" }}>
            <HiveCard
              hive={hive}
              onPress={() => router.push(`/hive/${hive.id}`)}
            />
          </View>
        ))}
      </View>

      {/* Trending */}
      <Text
        style={{
          fontSize: 17,
          fontWeight: "700",
          color: Colors.text.primary,
          paddingHorizontal: 20,
          marginBottom: 12,
        }}
      >
        Trending
      </Text>
      <View style={{ paddingHorizontal: 20, paddingBottom: 24, gap: 12 }}>
        {trendingHives.map((hive, index) => (
          <Pressable
            key={hive.id}
            onPress={() => router.push(`/hive/${hive.id}`)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Text
              style={{
                color: Colors.text.muted,
                fontSize: 16,
                fontWeight: "700",
                width: 24,
              }}
            >
              {index + 1}
            </Text>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: hive.color + "20",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 20 }}>{hive.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: Colors.text.primary,
                  fontSize: 15,
                  fontWeight: "600",
                }}
              >
                {hive.name}
              </Text>
              <Text
                style={{
                  color: Colors.text.muted,
                  fontSize: 12,
                }}
              >
                {formatCount(hive.membersCount)} members
              </Text>
            </View>
            <Button title="Join" variant="pill" />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
