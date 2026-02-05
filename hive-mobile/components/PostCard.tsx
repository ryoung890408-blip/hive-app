import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react-native";
import { useRouter } from "expo-router";
import { Colors } from "../constants/colors";
import { Avatar } from "./Avatar";
import { formatCount, type Post } from "../data/mock";

interface PostCardProps {
  post: Post;
  expanded?: boolean;
}

export function PostCard({ post, expanded = false }: PostCardProps) {
  const router = useRouter();

  return (
    <Pressable
      onPress={expanded ? undefined : () => router.push(`/post/${post.id}`)}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.default,
      }}
    >
      {/* Author row */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <Pressable onPress={() => router.push(`/user/${post.author.id}`)}>
          <Avatar name={post.author.name} size={40} />
        </Pressable>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Text
              style={{
                color: Colors.text.primary,
                fontSize: 15,
                fontWeight: "700",
              }}
            >
              {post.author.name}
            </Text>
            <Text
              style={{
                color: Colors.text.muted,
                fontSize: 13,
              }}
            >
              {post.author.handle}
            </Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Pressable onPress={() => router.push(`/hive/${post.hive.id}`)}>
              <Text
                style={{
                  color: Colors.primary[500],
                  fontSize: 12,
                  fontWeight: "600",
                }}
              >
                {post.hive.emoji} {post.hive.name}
              </Text>
            </Pressable>
            <Text style={{ color: Colors.text.muted, fontSize: 12 }}>
              {" \u00b7 "}
              {post.createdAt}
            </Text>
          </View>
        </View>
        <Pressable style={{ padding: 4 }}>
          <MoreHorizontal size={20} color={Colors.text.muted} />
        </Pressable>
      </View>

      {/* Text */}
      <Text
        style={{
          color: Colors.text.secondary,
          fontSize: 14,
          lineHeight: 21,
          marginBottom: post.image ? 10 : 0,
        }}
        numberOfLines={expanded ? undefined : 4}
      >
        {post.text}
      </Text>

      {/* Image */}
      {post.image && (
        <Image
          source={{ uri: post.image }}
          style={{
            width: "100%",
            height: expanded ? 220 : 200,
            borderRadius: 12,
            marginTop: 4,
            backgroundColor: Colors.bg.tertiary,
          }}
          resizeMode="cover"
        />
      )}

      {/* Actions */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: 12,
          gap: 20,
        }}
      >
        <Pressable
          style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
        >
          <Heart
            size={20}
            color={post.liked ? Colors.accent.red : Colors.text.muted}
            fill={post.liked ? Colors.accent.red : "none"}
          />
          <Text
            style={{
              color: post.liked ? Colors.accent.red : Colors.text.muted,
              fontSize: 13,
              fontWeight: "500",
            }}
          >
            {formatCount(post.likesCount)}
          </Text>
        </Pressable>
        <Pressable
          style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
        >
          <MessageCircle size={20} color={Colors.text.muted} />
          <Text
            style={{
              color: Colors.text.muted,
              fontSize: 13,
              fontWeight: "500",
            }}
          >
            {formatCount(post.commentsCount)}
          </Text>
        </Pressable>
        <Pressable
          style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
        >
          <Share2 size={18} color={Colors.text.muted} />
          <Text
            style={{
              color: Colors.text.muted,
              fontSize: 13,
              fontWeight: "500",
            }}
          >
            {formatCount(post.sharesCount)}
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
