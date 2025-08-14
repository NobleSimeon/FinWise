import { Dimensions, Image, ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

interface OnboardingItemProps {
  item: {
    img: ImageSourcePropType;
    title: string;
  };
  currentIndex: number;
  totalItems: number;
  onNext: () => void;
}

export default function OnboardingItem({ item, currentIndex, totalItems, onNext }: OnboardingItemProps) {
  return (
    <View 
      className="flex-1 items-center justify-center bg-primary-400"
      style={{ width, height }}
    >
      <View className="h-1/3 w-full flex items-center justify-center px-20">
        <Text className="text-primary-600 text-3xl font-poppins-semibold text-balance text-center leading-10">
          {item.title}
        </Text>
      </View>
      <View className="flex-1 items-center justify-center bg-primary-100 w-full rounded-t-[50px]">
        <View className="relative items-center justify-center">
          <View className="w-[248px] h-[248px] rounded-full bg-primary-200 absolute top-12"/>
          <Image
            source={item.img}
            className="w-[287px] h-[287px]"
            resizeMode="cover"
          />
        </View>
        {/* Bottom navigation */}
        <View className="items-center pb-5">
          <TouchableOpacity className="mb-6 mt-16" onPress={onNext}>
            <Text className="text-primary-600 font-poppins-semibold text-3xl text-center">
              Next
              {/* {currentIndex === totalItems - 1 ? 'Get Started' : 'Next'} */}
            </Text>
          </TouchableOpacity>
          
          {/* Page indicators */}
          <View className="flex-row items-center gap-3">
            {Array.from({ length: totalItems }).map((_, index) => (
              <View 
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex 
                    ? 'bg-primary-400' 
                    : 'border-2 border-primary-600'
                }`} 
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
