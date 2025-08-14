import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react'
import { Text, View } from 'react-native';

const Index = () => {
  const router = useRouter();
  return (
    <View className="flex-1 items-center justify-center bg-primary-400">
      <LottieView source={require('../assets/lottie/Animation.json')}
      onAnimationFinish={() => router.replace('/onboarding')} 
      autoPlay
      loop={false} style={{ width:109, height: 115 }} />
      <View>
        <Text className="text-white text-[52px] font-poppins-semibold mt-3">FinWise</Text>
      </View>
    </View>
  );
}

export default Index