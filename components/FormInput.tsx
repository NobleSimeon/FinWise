import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Ionicons from "@expo/vector-icons/Ionicons";
import { cn } from '@/utils';

interface FormInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    editable?: boolean;
    multiline?: boolean;
    numberOfLines?: number;
    style?: string;
    inputStyle?: string;
    labelStyle?: string;
    containerStyle?: string;
}

const FormInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  editable = true,
  multiline = false,
  numberOfLines = 1,
  style,
  inputStyle,
  labelStyle,
  containerStyle,
} : FormInputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const isPasswordField = secureTextEntry;
  const showEyeIcon = isPasswordField;

  return (
    <View className={cn(`w-full ${containerStyle || ''}`)}>
      {/* Label */}
      <Text className={cn(`text-primary-700 text-subtitle mb-2 ml-4 ${labelStyle || ''}`)}>
        {label}
      </Text>
      
      {/* Input Container */}
      <View 
        className={cn(`bg-primary-200 rounded-full px-8 py-3 flex-row items-center ${style || ''}`)}
      >
        {/* Text Input */}
        <TextInput
          className={cn(`flex-1 text-primary-700 text-base font-poppins ${inputStyle || ''}`)}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPasswordField && !isPasswordVisible}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={editable}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />
        
        {/* Eye Icon for Password Fields */}
        {showEyeIcon && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            className="ml-3 p-1 absolute right-4"
            activeOpacity={0.7}
          >
            <Ionicons name={isPasswordVisible ? 'eye-off' : 'eye'} size={20} color="#0E3E3E" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// Example usage component
// const FormExample = () => {
//   const [formData, setFormData] = useState({
//     username: '',
//     fullName: '',
//     email: '',
//     mobile: '',
//     dateOfBirth: '',
//     password: '',
//     confirmPassword: '',
//   });

//   const updateField = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   return (
//     <View className="flex-1 bg-white px-6 py-8">
//       <Text className="text-2xl font-bold text-gray-800 mb-8 text-center">
//         Create Account
//       </Text>
      
//       <FormInput
//         label="Username Or Email"
//         placeholder="example@example.com"
//         value={formData.username}
//         onChangeText={(value) => updateField('username', value)}
//         keyboardType="email-address"
//         autoCapitalize="none"
//       />

//       <FormInput
//         label="Full Name"
//         placeholder="example@example.com"
//         value={formData.fullName}
//         onChangeText={(value) => updateField('fullName', value)}
//         autoCapitalize="words"
//       />

//       <FormInput
//         label="Email"
//         placeholder="example@example.com"
//         value={formData.email}
//         onChangeText={(value) => updateField('email', value)}
//         keyboardType="email-address"
//         autoCapitalize="none"
//       />

//       <FormInput
//         label="Mobile Number"
//         placeholder="+ 123 456 789"
//         value={formData.mobile}
//         onChangeText={(value) => updateField('mobile', value)}
//         keyboardType="phone-pad"
//       />

//       <FormInput
//         label="Date Of Birth"
//         placeholder="DD / MM /YYY"
//         value={formData.dateOfBirth}
//         onChangeText={(value) => updateField('dateOfBirth', value)}
//         keyboardType="numeric"
//       />

//       <FormInput
//         label="Password"
//         placeholder="Enter your password"
//         value={formData.password}
//         onChangeText={(value) => updateField('password', value)}
//         secureTextEntry={true}
//       />

//       <FormInput
//         label="Confirm Password"
//         placeholder="Confirm your password"
//         value={formData.confirmPassword}
//         onChangeText={(value) => updateField('confirmPassword', value)}
//         secureTextEntry={true}
//       />
//     </View>
//   );
// };

export default FormInput;