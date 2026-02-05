import React, { useState } from "react";
import { TextInput, View, Text, TextInputProps } from "react-native";
import { Colors } from "../constants/colors";

interface InputProps extends TextInputProps {
  label?: string;
}

export function Input({ label, style, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={{ width: "100%" }}>
      {label && (
        <Text
          style={{
            color: Colors.text.tertiary,
            fontSize: 13,
            fontWeight: "500",
            marginBottom: 6,
          }}
        >
          {label}
        </Text>
      )}
      <TextInput
        placeholderTextColor={Colors.text.disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          {
            backgroundColor: Colors.bg.secondary,
            borderWidth: 1,
            borderColor: focused ? Colors.primary[500] : Colors.border.default,
            borderRadius: 12,
            paddingVertical: 14,
            paddingHorizontal: 16,
            color: Colors.text.primary,
            fontSize: 15,
          },
          style,
        ]}
        {...props}
      />
    </View>
  );
}
