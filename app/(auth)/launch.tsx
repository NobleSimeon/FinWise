import FinWise from "@/components/svg/FinWise";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const Launch = () => {
  const router = useRouter();
  return (
    <View className="flex-1 justify-center items-center bg-primary-100">
      <FinWise />
      <View className="max-w-[236] gap-1">
        <Text className="text-primary-400 text-[52px] font-poppins-semibold mt-3 text-center leading-[57px]">
          FinWise
        </Text>
        <Text className="text-center text-subtext text-primary-900">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod. </Text>
      </View>
      <View className="max-w-52 mx-auto gap-3 w-full mt-10">
          <TouchableOpacity 
          onPress={()=> router.push('/signin')}
          className="bg-primary-400 w-full justify-center items-center p-4 rounded-full">
            <Text className="text-xl text-primary-700 font-poppins-semibold">Log In</Text>
          </TouchableOpacity>
          <TouchableOpacity
          onPress={() => router.push('/signup')}
          className="bg-primary-200 w-full justify-center items-center p-4 rounded-full">
            <Text className="text-xl text-primary-700 font-poppins-semibold">Sign Up</Text>
          </TouchableOpacity>
          <TouchableOpacity 
          onPress={()=> router.push('./forget-password/')}
          className="bg-transparent">
            <Text className="text-subtext-semibold text-primary-700 text-center">Forgot Password?</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
};

export default Launch;
