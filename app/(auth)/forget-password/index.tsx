import FormInput from "@/components/FormInput";
import Facebook from "@/components/svg/Facebook";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";

const Index = () => {
  const [formData, setFormData] = useState({
    email: "",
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
        <Text className="text-heading leading-6 text-center text-primary-700">
          Forgot Password
        </Text>
      </View>
      <View className="flex-1 bg-primary-100 rounded-t-[60px] px-9 py-[90px]">
        <Text className="text-title text-primary-600">Reset Your Password?</Text>
        <Text className="text-subtext text-primary-600 mt-3.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </Text>
        <View className="w-full gap-11 items-center mt-20">
          <FormInput
            label="Enter Email Address"
            placeholder="example@example.com"
            value={formData.email}
            onChangeText={(value: string) => updateField("username", value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => router.push("/forget-password/security")}
            className="bg-primary-400 w-full max-w-52 justify-center items-center p-4 rounded-full"
          >
            <Text className="text-title text-primary-700">Next Step</Text>
          </TouchableOpacity>
        </View>
        <View className="items-center mt-[90px]">
          <TouchableOpacity
            onPress={() => router.push('/signup')}
            className="bg-primary-200 w-full max-w-52 justify-center items-center p-4 rounded-full mt-3.5"
          >
            <Text className="text-title text-primary-700">Sign Up</Text>
          </TouchableOpacity>
          <Text className="text-paragraph mt-7">Or sign up with</Text>
          <View className="mt-5 flex-row items-center justify-center gap-4">
            <Facebook />
            <Image
              source={require('@/assets/images/Google.png')}
              className="size-10"
            />
          </View>
          <Text className="text-paragraph mt-7">Don't have an account? <TouchableOpacity onPress={() => router.push('/signup')}><Text className="text-secondary-400 leading-6">Sign Up</Text></TouchableOpacity></Text>
        </View>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Index;
