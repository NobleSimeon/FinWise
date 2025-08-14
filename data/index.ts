import { ImageSourcePropType } from 'react-native';

export interface OnboardingData {
  img: ImageSourcePropType;
  title: string;
}

export const onboardingData: OnboardingData[] = [
  {
    img: require('../assets/images/onboarding1.png'),
    title: 'Welcome To Expense Manager',
  },
  {
    img: require('../assets/images/onboarding2.png'),
    title: 'Are You Ready To Take Control Of Your Finances?',
  },
];