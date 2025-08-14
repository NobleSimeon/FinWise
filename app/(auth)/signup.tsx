import FormInput from '@/components/FormInput';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const SignUp = () => {
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    email: '',
    mobile: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
  });
  const router = useRouter();

  const updateField = (field:string, value:string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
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
      <View className="py-16">
        <Text className="text-heading text-center text-primary-700">
          Create Account
        </Text>
      </View>
      <View className="flex-1 bg-primary-100 rounded-t-[60px] px-9 pb-[90px] pt-9">
        <View className="w-full gap-6">
          <FormInput
        label="Full Name"
        placeholder="example@example.com"
        value={formData.fullName}
        onChangeText={(value) => updateField('fullName', value)}
        autoCapitalize="words"
      />
          <FormInput
            label="Username Or Email"
            placeholder="example@example.com"
            value={formData.username}
            onChangeText={(value: string) => updateField("username", value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormInput
        label="Mobile Number"
        placeholder="+ 123 456 789"
        value={formData.mobile}
        onChangeText={(value) => updateField('mobile', value)}
        keyboardType="phone-pad"
      />

      <FormInput
        label="Date Of Birth"
        placeholder="DD / MM /YYY"
        value={formData.dateOfBirth}
        onChangeText={(value) => updateField('dateOfBirth', value)}
        keyboardType="numeric"
      />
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
        <View className="items-center mt-7 gap-3">
          <Text className='text-subtext max-w-[14rem] text-center'>By continuing, you agree to
            <Text className='text-subtext-semibold'> Terms of Use</Text> and <Text className='text-subtext-semibold'>Privacy Policy.</Text>
          </Text>
          <TouchableOpacity
            onPress={() => {}}
            className="bg-primary-400 w-full max-w-52 justify-center items-center p-4 rounded-full"
          >
            <Text className="text-title text-primary-700">Sign Up</Text>
          </TouchableOpacity>
          <Text className="text-paragraph">Already have an account? <TouchableOpacity onPress={() => router.push('/signin')}><Text className="text-secondary-400 leading-6">Log in</Text></TouchableOpacity></Text>
        </View>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default SignUp