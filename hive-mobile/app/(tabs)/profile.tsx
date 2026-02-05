import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Settings } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { Avatar } from "../../components/Avatar";
import { Button } from "../../components/Button";
import { HiveChip } from "../../components/HiveChip";
import { PostCard } from "../../components/PostCard";
import { currentUser, hives, posts, formatCount } from "../../data/mock";

const TABS = ["Posts", "Liked"] as const;

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"Posts" | "Liked">("Posts");

  const userPosts = posts.filter((p) => p.author.id === currentUser.id);
  const likedPosts = posts.filter((p) => p.liked);
  const joinedHives = hives.slice(0, 4);

  return (
    <FlatList
      data={activeTab === "Posts" ? userPosts : likedPosts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostCard post={item} />}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View>
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              paddingHorizontal: 20,
              paddingTop: insets.top + 12,
              paddingBottom: 8,
            }}
          >
            <Pressable>
              <Settings size={22} color={Colors.text.secondary} />
            </Pressable>
          </View>

          {/* Avatar & Name */}
          <View style={{ alignItems: "center", paddingBottom: 16 }}>
            <Avatar name={currentUser.name} size={80} />
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 22,
                fontWeight: "800",
                marginTop: 12,
              }}
            >
              {currentUser.name}
            </Text>
            <Text
              style={{
                color: Colors.text.muted,
                fontSize: 14,
                marginTop: 2,
              }}
            >
              {currentUser.handle}
            </Text>
            <Text
              style={{
                color: Colors.text.secondary,
                fontSize: 14,
                marginTop: 8,
                textAlign: "center",
                paddingHorizontal: 40,
              }}
            >
              {currentUser.bio}
            </Text>
          </View>

          {/* Stats */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              gap: 32,
              paddingVertical: 12,
            }}
          >
            {[
              { label: "Posts", value: currentUser.postsCount },
              { label: "Followers", value: currentUser.followersCount },
              { label: "Following", value: currentUser.followingCount },
            ].map((stat) => (
              <View key={stat.label} style={{ alignItems: "center" }}>
                <Text
                  style={{
                    color: Colors.text.primary,
                    fontSize: 17,
                    fontWeight: "700",
                  }}
                >
                  {formatCount(stat.value)}
                </Text>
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

          {/* Edit Profile */}
          <View
            style={{
              alignItems: "center",
              paddingVertical: 12,
            }}
          >
            <Button title="Edit Profile" variant="outline" />
          </View>

          {/* Joined Hives */}
          <View style={{ paddingHorizontal: 20, paddingVertical: 12 }}>
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 15,
                fontWeight: "700",
                marginBottom: 10,
              }}
            >
              Joined Hives
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {joinedHives.map((hive) => (
                <HiveChip
                  key={hive.id}
                  label={hive.name}
                  emoji={hive.emoji}
                />
              ))}
            </ScrollView>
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
            No posts yet
          </Text>
        </View>
      }
    />
  );
}
