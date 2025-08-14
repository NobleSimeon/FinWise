import Facebook from "@/components/svg/Facebook";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";

const Security = () => {
  const [correctPin] = useState("123456"); 
  const [input, setInput] = useState("");
  const [filled, setFilled] = useState(false);
  
  const handleFilled = (enteredPin: string) => {
    if (enteredPin === correctPin) {
      router.push("./new-password");
    } else {
      Alert.alert("Incorrect PIN", "Please try again.");
    }
  };
  
  const router = useRouter();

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
          Security Pin
        </Text>
      </View>
      <View className="flex-1 bg-primary-100 rounded-t-[60px] px-9 py-[90px]">
        <Text className="text-title text-primary-600 text-center">Enter Security Pin</Text>
        <View className="w-full items-center">
          <OtpInput
            numberOfDigits={6}
            autoFocus={false}
            focusColor="#00D09E"
            blurOnFilled={true}
            theme={{
              containerStyle: { marginBottom: 88, display: "flex", gap: "15px", marginTop: 68 },
              pinCodeContainerStyle: {
                borderWidth: 2,
                borderRadius: 999,
                borderColor: "#DFF7E2",
                width: 40,
                height: 40,
              },
              pinCodeTextStyle: { fontSize: 18, fontWeight: "bold", color: "#0E3E3E" },
              filledPinCodeContainerStyle: { borderColor: "#00D09E" },
            }}
            onTextChange={(text) => {
              setFilled(false);
              setInput(text);
              console.log("Current: ", text);
            }}
            onFilled={(text) => {
              setInput(text);
              setFilled(true);
              console.log("Full OTP: ", text);
            }}
          />
          <TouchableOpacity
            disabled={!filled}
            onPress={() => handleFilled(input)}
            className="bg-primary-400 w-full max-w-52 justify-center items-center p-4 rounded-full"
            style={{
              opacity: filled ? 1 : 0.5,
            }}
          >
            <Text className="text-title text-primary-700">Next Step</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {}}
            className="bg-primary-200 w-full max-w-52 justify-center items-center p-4 rounded-full mt-5"
          >
            <Text className="text-title text-primary-700">Send Again</Text>
          </TouchableOpacity>
        </View>
        <View className="items-center mt-[90px]">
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

export default Security;
