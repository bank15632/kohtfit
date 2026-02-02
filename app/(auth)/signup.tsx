import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { Link, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';

export default function SignUpScreen() {
  const { t } = useTranslation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert(t('common.error'), 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(t('common.error'), 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert(t('common.error'), 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) {
        Alert.alert(t('common.error'), error.message);
      } else if (data.user) {
        // Create profile in profiles table
        await supabase.from('profiles').insert({
          id: data.user.id,
          email: data.user.email!,
          full_name: fullName,
        });

        Alert.alert(
          t('common.success'),
          'Account created! Please check your email to verify.',
          [{ text: 'OK', onPress: () => router.replace('/(auth)/login') }]
        );
      }
    } catch (error) {
      Alert.alert(t('common.error'), 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          className="px-6"
        >
          {/* Back Button */}
          <Pressable
            onPress={() => router.back()}
            className="absolute top-4 left-0 p-2"
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>

          {/* Logo */}
          <View className="items-center mb-8 mt-16">
            <FontAwesome5 name="dumbbell" size={48} color="#ef4444" />
            <Text className="mt-4 text-3xl font-bold text-white">KOHTFIT</Text>
            <Text className="mt-2 text-dark-400">{t('common.signup')}</Text>
          </View>

          {/* Full Name Input */}
          <View className="mb-4">
            <Text className="mb-2 text-sm text-dark-300">Full Name</Text>
            <View className="flex-row items-center px-4 bg-dark-800 rounded-xl">
              <Ionicons name="person-outline" size={20} color="#64748b" />
              <TextInput
                className="flex-1 py-4 ml-3 text-white"
                placeholder="John Doe"
                placeholderTextColor="#64748b"
                value={fullName}
                onChangeText={setFullName}
              />
            </View>
          </View>

          {/* Email Input */}
          <View className="mb-4">
            <Text className="mb-2 text-sm text-dark-300">{t('common.email')}</Text>
            <View className="flex-row items-center px-4 bg-dark-800 rounded-xl">
              <Ionicons name="mail-outline" size={20} color="#64748b" />
              <TextInput
                className="flex-1 py-4 ml-3 text-white"
                placeholder="your@email.com"
                placeholderTextColor="#64748b"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <Text className="mb-2 text-sm text-dark-300">{t('common.password')}</Text>
            <View className="flex-row items-center px-4 bg-dark-800 rounded-xl">
              <Ionicons name="lock-closed-outline" size={20} color="#64748b" />
              <TextInput
                className="flex-1 py-4 ml-3 text-white"
                placeholder="••••••••"
                placeholderTextColor="#64748b"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="#64748b"
                />
              </Pressable>
            </View>
          </View>

          {/* Confirm Password Input */}
          <View className="mb-6">
            <Text className="mb-2 text-sm text-dark-300">{t('common.confirmPassword')}</Text>
            <View className="flex-row items-center px-4 bg-dark-800 rounded-xl">
              <Ionicons name="lock-closed-outline" size={20} color="#64748b" />
              <TextInput
                className="flex-1 py-4 ml-3 text-white"
                placeholder="••••••••"
                placeholderTextColor="#64748b"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
              />
            </View>
          </View>

          {/* Sign Up Button */}
          <Pressable
            onPress={handleSignUp}
            disabled={loading}
            className={`py-4 rounded-xl ${loading ? 'bg-primary-600' : 'bg-primary-500'}`}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-lg font-bold text-center text-white">
                {t('common.signup')}
              </Text>
            )}
          </Pressable>

          {/* Terms */}
          <Text className="mt-4 text-sm text-center text-dark-500">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </Text>

          {/* Login Link */}
          <View className="flex-row justify-center mt-8 mb-8">
            <Text className="text-dark-400">Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <Pressable>
                <Text className="font-semibold text-primary-500">
                  {t('common.login')}
                </Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
