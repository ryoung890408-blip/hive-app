import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Image, Camera, MapPin, Hash } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { Avatar } from "../../components/Avatar";
import { HiveChip } from "../../components/HiveChip";
import { currentUser, hives } from "../../data/mock";

export default function CreateScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [text, setText] = useState("");
  const [selectedHive, setSelectedHive] = useState(hives[0]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, paddingTop: insets.top }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.default,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: Colors.text.secondary, fontSize: 16 }}>
            Cancel
          </Text>
        </Pressable>
        <Text
          style={{
            color: Colors.text.primary,
            fontSize: 17,
            fontWeight: "700",
          }}
        >
          New Post
        </Text>
        <Pressable
          style={{
            backgroundColor:
              text.trim().length > 0 ? Colors.primary[500] : Colors.bg.tertiary,
            paddingVertical: 6,
            paddingHorizontal: 16,
            borderRadius: 20,
          }}
        >
          <Text
            style={{
              color:
                text.trim().length > 0 ? "#fff" : Colors.text.disabled,
              fontSize: 14,
              fontWeight: "600",
            }}
          >
            Post
          </Text>
        </Pressable>
      </View>

      {/* Author + Hive Selector */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: 16,
          gap: 10,
        }}
      >
        <Avatar name={currentUser.name} size={40} />
        <HiveChip
          label={selectedHive.name}
          emoji={selectedHive.emoji}
          active
        />
      </View>

      {/* Text Area */}
      <TextInput
        placeholder="What's on your mind?"
        placeholderTextColor={Colors.text.disabled}
        multiline
        value={text}
        onChangeText={setText}
        style={{
          flex: 1,
          color: Colors.text.primary,
          fontSize: 16,
          lineHeight: 24,
          paddingHorizontal: 16,
          paddingTop: 16,
          textAlignVertical: "top",
        }}
      />

      {/* Toolbar */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderTopWidth: 1,
          borderTopColor: Colors.border.default,
          gap: 20,
          paddingBottom: insets.bottom + 12,
        }}
      >
        <Pressable style={{ padding: 4 }}>
          <Image size={22} color={Colors.text.muted} />
        </Pressable>
        <Pressable style={{ padding: 4 }}>
          <Camera size={22} color={Colors.text.muted} />
        </Pressable>
        <Pressable style={{ padding: 4 }}>
          <MapPin size={22} color={Colors.text.muted} />
        </Pressable>
        <Pressable style={{ padding: 4 }}>
          <Hash size={22} color={Colors.text.muted} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
