import React from "react";
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Gradients } from "../../constants/colors";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";

export default function SignupScreen() {
  const router = useRouter();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingVertical: 40,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          <LinearGradient
            colors={[Gradients.primary[0], Gradients.primary[1]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 80,
              height: 80,
              borderRadius: 22,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 36, fontWeight: "800", color: "#fff" }}>
              H
            </Text>
          </LinearGradient>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "800",
              color: Colors.primary[500],
            }}
          >
            Create Account
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: Colors.text.muted,
              marginTop: 4,
            }}
          >
            Join the hive today
          </Text>
        </View>

        {/* Form */}
        <View style={{ gap: 14, marginBottom: 20 }}>
          <Input placeholder="Full name" autoCapitalize="words" />
          <Input
            placeholder="Email address"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input placeholder="Password" secureTextEntry />
          <Input placeholder="Confirm password" secureTextEntry />
        </View>

        <Button
          title="Create Account"
          variant="primary"
          fullWidth
          onPress={() => router.replace("/(tabs)")}
        />

        {/* Footer */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 32,
          }}
        >
          <Text style={{ color: Colors.text.muted, fontSize: 14 }}>
            Already have an account?{" "}
          </Text>
          <Pressable onPress={() => router.back()}>
            <Text
              style={{
                color: Colors.primary[500],
                fontSize: 14,
                fontWeight: "600",
              }}
            >
              Sign In
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
