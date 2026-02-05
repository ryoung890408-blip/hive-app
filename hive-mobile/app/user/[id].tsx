import React from "react";
import { View, Text, Pressable, FlatList, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { Avatar } from "../../components/Avatar";
import { Button } from "../../components/Button";
import { HiveChip } from "../../components/HiveChip";
import { PostCard } from "../../components/PostCard";
import { users, hives, posts, formatCount } from "../../data/mock";

export default function UserProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const user = users.find((u) => u.id === id) ?? users[1];
  const userPosts = posts.filter((p) => p.author.id === user.id);
  const userHives = hives.slice(0, 3);

  return (
    <FlatList
      data={userPosts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostCard post={item} />}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View>
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 16,
              paddingTop: insets.top + 8,
              paddingBottom: 12,
              gap: 12,
            }}
          >
            <Pressable onPress={() => router.back()} style={{ padding: 4 }}>
              <ArrowLeft size={24} color={Colors.text.primary} />
            </Pressable>
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 17,
                fontWeight: "700",
              }}
            >
              Profile
            </Text>
          </View>

          {/* User Info */}
          <View style={{ alignItems: "center", paddingBottom: 16 }}>
            <Avatar name={user.name} size={80} />
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 22,
                fontWeight: "800",
                marginTop: 12,
              }}
            >
              {user.name}
            </Text>
            <Text
              style={{
                color: Colors.text.muted,
                fontSize: 14,
                marginTop: 2,
              }}
            >
              {user.handle}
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
              {user.bio}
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
              { label: "Posts", value: user.postsCount },
              { label: "Followers", value: user.followersCount },
              { label: "Following", value: user.followingCount },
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

          {/* Follow Button */}
          <View
            style={{
              alignItems: "center",
              paddingVertical: 12,
            }}
          >
            <Button title="Follow" variant="pill" />
          </View>

          {/* Hives */}
          <View style={{ paddingHorizontal: 20, paddingVertical: 12 }}>
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 15,
                fontWeight: "700",
                marginBottom: 10,
              }}
            >
              Active in
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {userHives.map((hive) => (
                <HiveChip
                  key={hive.id}
                  label={hive.name}
                  emoji={hive.emoji}
                />
              ))}
            </ScrollView>
          </View>

          {/* Posts Header */}
          <View
            style={{
              borderBottomWidth: 1,
              borderBottomColor: Colors.border.default,
              paddingVertical: 12,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: Colors.primary[500],
                fontSize: 14,
                fontWeight: "600",
              }}
            >
              Posts
            </Text>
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
