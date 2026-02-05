import React from "react";
import { View, Text, ScrollView, Pressable, TextInput, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Send } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { Avatar } from "../../components/Avatar";
import { PostCard } from "../../components/PostCard";
import { posts, comments, currentUser } from "../../data/mock";

export default function PostDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const post = posts.find((p) => p.id === id) ?? posts[0];

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: insets.top + 8,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.default,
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
          Post
        </Text>
      </View>

      {/* Scrollable content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}
      >
        <PostCard post={post} expanded />

        {/* Comments Header */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 8,
          }}
        >
          <Text
            style={{
              color: Colors.text.primary,
              fontSize: 15,
              fontWeight: "700",
            }}
          >
            Comments ({comments.length})
          </Text>
        </View>

        {/* Comments */}
        {comments.map((comment) => (
          <View
            key={comment.id}
            style={{
              flexDirection: "row",
              paddingHorizontal: 16,
              paddingVertical: 10,
              gap: 10,
            }}
          >
            <Avatar name={comment.author.name} size={32} />
            <View style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  marginBottom: 2,
                }}
              >
                <Text
                  style={{
                    color: Colors.text.primary,
                    fontSize: 13,
                    fontWeight: "600",
                  }}
                >
                  {comment.author.name}
                </Text>
                <Text style={{ color: Colors.text.muted, fontSize: 12 }}>
                  {comment.createdAt}
                </Text>
              </View>
              <Text
                style={{
                  color: Colors.text.secondary,
                  fontSize: 14,
                  lineHeight: 20,
                }}
              >
                {comment.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Comment Input Bar */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 10,
          paddingBottom: Platform.OS === "ios" ? insets.bottom + 4 : 10,
          backgroundColor: Colors.bg.secondary,
          borderTopWidth: 1,
          borderTopColor: Colors.border.default,
          gap: 10,
        }}
      >
        <Avatar name={currentUser.name} size={32} />
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.bg.primary,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: Colors.border.default,
            paddingHorizontal: 14,
            paddingVertical: 8,
          }}
        >
          <TextInput
            placeholder="Add a comment..."
            placeholderTextColor={Colors.text.disabled}
            style={{
              color: Colors.text.primary,
              fontSize: 14,
            }}
          />
        </View>
        <Pressable style={{ padding: 4 }}>
          <Send size={20} color={Colors.primary[500]} />
        </Pressable>
      </View>
    </View>
  );
}
