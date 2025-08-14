import FormInput from "@/components/FormInput";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";

const NewPassword = () => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const router = useRouter();

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        className="bg-primary-400 flex-1 pt-safe"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
      <View className="pt-16 pb-16">
        <Text className="text-heading text-center text-primary-700">
          New Password
        </Text>
      </View>
      <View className="flex-1 bg-primary-100 rounded-t-[60px] px-9 py-[90px]">
        <View className="w-full gap-6">
          <FormInput
            label="Password"
            placeholder="• • • • • • • •"
            value={formData.password}
            onChangeText={(value) => updateField("password", value)}
            secureTextEntry={true}
          />
          <FormInput
        label="Confirm Password"
        placeholder="• • • • • • • •"
        value={formData.confirmPassword}
        onChangeText={(value) => updateField('confirmPassword', value)}
        secureTextEntry={true}
      />
        </View>
        <View className="items-center mt-[90px]">
          <TouchableOpacity
            onPress={() => router.push('./success')}
            className="bg-primary-400 w-full justify-center items-center p-4 rounded-full"
          >
            <Text className="text-title text-primary-700">Change Password</Text>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default NewPassword;
