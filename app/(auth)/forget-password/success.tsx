import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react'
import { Text, View } from 'react-native';

const Success = () => {
  const router = useRouter();
  return (
    <View className="flex-1 items-center justify-center bg-primary-400">
      <LottieView source={require('@/assets/lottie/Success.json')}
      onAnimationFinish={() => router.dismissTo('/launch')} 
      autoPlay
      loop={false} style={{ width:109, height: 115 }} />
      <View>
        <Text className="text-white text-xl max-w-[20ch] font-poppins-semibold mt-3 text-center">Password Has been Changed successfully</Text>
      </View>
    </View>
  );
}

export default Success