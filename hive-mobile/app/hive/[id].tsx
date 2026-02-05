import React, { useState } from "react";
import { View, Text, Pressable, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Share2 } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { Button } from "../../components/Button";
import { PostCard } from "../../components/PostCard";
import { hives, posts, formatCount } from "../../data/mock";

const TABS = ["Latest", "Popular", "Members"] as const;

export default function HiveDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<"Latest" | "Popular" | "Members">("Latest");

  const hive = hives.find((h) => h.id === id) ?? hives[0];
  const hivePosts = posts.filter((p) => p.hive.id === hive.id);

  return (
    <FlatList
      data={hivePosts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostCard post={item} />}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View>
          {/* Header Bar */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 16,
              paddingTop: insets.top + 8,
              paddingBottom: 12,
            }}
          >
            <Pressable onPress={() => router.back()} style={{ padding: 4 }}>
              <ArrowLeft size={24} color={Colors.text.primary} />
            </Pressable>
            <Pressable style={{ padding: 4 }}>
              <Share2 size={20} color={Colors.text.secondary} />
            </Pressable>
          </View>

          {/* Banner */}
          <View
            style={{
              alignItems: "center",
              paddingHorizontal: 20,
              paddingBottom: 20,
            }}
          >
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                backgroundColor: hive.color + "20",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 32 }}>{hive.emoji}</Text>
            </View>
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 22,
                fontWeight: "800",
              }}
            >
              {hive.name}
            </Text>
            <Text
              style={{
                color: Colors.text.secondary,
                fontSize: 14,
                textAlign: "center",
                marginTop: 6,
                lineHeight: 20,
                paddingHorizontal: 20,
              }}
            >
              {hive.description}
            </Text>

            {/* Stats */}
            <View
              style={{
                flexDirection: "row",
                gap: 24,
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              {[
                { label: "Members", value: hive.membersCount },
                { label: "Posts", value: hive.postsCount },
                ...(hive.trending
                  ? [{ label: "Trending", value: 0 }]
                  : []),
              ].map((stat) => (
                <View key={stat.label} style={{ alignItems: "center" }}>
                  {stat.label === "Trending" ? (
                    <Text
                      style={{
                        color: Colors.primary[500],
                        fontSize: 15,
                        fontWeight: "700",
                      }}
                    >
                      \ud83d\udd25
                    </Text>
                  ) : (
                    <Text
                      style={{
                        color: Colors.text.primary,
                        fontSize: 16,
                        fontWeight: "700",
                      }}
                    >
                      {formatCount(stat.value)}
                    </Text>
                  )}
                  <Text
                    style={{
                      color: Colors.text.muted,
                      fontSize: 12,
                    }}
                  >
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>

            <Button title="Joined" variant="pill" />
          </View>

          {/* Tab Switcher */}
          <View
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderBottomColor: Colors.border.default,
            }}
          >
            {TABS.map((tab) => (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={{
                  flex: 1,
                  alignItems: "center",
                  paddingVertical: 12,
                  borderBottomWidth: 2,
                  borderBottomColor:
                    activeTab === tab
                      ? Colors.primary[500]
                      : "transparent",
                }}
              >
                <Text
                  style={{
                    color:
                      activeTab === tab
                        ? Colors.primary[500]
                        : Colors.text.muted,
                    fontSize: 14,
                    fontWeight: "600",
                  }}
                >
                  {tab}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={
        <View style={{ alignItems: "center", paddingVertical: 40 }}>
          <Text style={{ color: Colors.text.muted, fontSize: 14 }}>
            No posts in this hive yet
          </Text>
        </View>
      }
    />
  );
}
