import React from "react";
import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Heart, MessageCircle, UserPlus, Users } from "lucide-react-native";
import { Colors } from "../../constants/colors";
import { Avatar } from "../../components/Avatar";
import { users } from "../../data/mock";

const NOTIFICATIONS = [
  {
    id: "n1",
    type: "like" as const,
    user: users[1],
    text: "liked your post",
    time: "2m ago",
  },
  {
    id: "n2",
    type: "comment" as const,
    user: users[2],
    text: "commented on your photo",
    time: "15m ago",
  },
  {
    id: "n3",
    type: "follow" as const,
    user: users[3],
    text: "started following you",
    time: "1h ago",
  },
  {
    id: "n4",
    type: "hive" as const,
    user: users[4],
    text: "joined Photography hive",
    time: "3h ago",
  },
  {
    id: "n5",
    type: "like" as const,
    user: users[3],
    text: "liked your comment",
    time: "5h ago",
  },
  {
    id: "n6",
    type: "comment" as const,
    user: users[1],
    text: "replied to your comment",
    time: "8h ago",
  },
];

const ICON_MAP = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  hive: Users,
};

const ICON_COLOR_MAP = {
  like: Colors.accent.red,
  comment: Colors.primary[500],
  follow: "#3b82f6",
  hive: "#10b981",
};

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, paddingTop: insets.top }}
      showsVerticalScrollIndicator={false}
    >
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
        Notifications
      </Text>

      {NOTIFICATIONS.map((notif) => {
        const Icon = ICON_MAP[notif.type];
        const iconColor = ICON_COLOR_MAP[notif.type];

        return (
          <View
            key={notif.id}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: Colors.border.default,
              gap: 12,
            }}
          >
            <Avatar name={notif.user.name} size={40} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: Colors.text.secondary, fontSize: 14 }}>
                <Text
                  style={{ color: Colors.text.primary, fontWeight: "600" }}
                >
                  {notif.user.name}
                </Text>{" "}
                {notif.text}
              </Text>
              <Text
                style={{
                  color: Colors.text.muted,
                  fontSize: 12,
                  marginTop: 2,
                }}
              >
                {notif.time}
              </Text>
            </View>
            <Icon size={18} color={iconColor} />
          </View>
        );
      })}
    </ScrollView>
  );
}
