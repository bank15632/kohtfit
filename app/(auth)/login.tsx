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
} from 'react-native';
import { Link, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';

export default function LoginScreen() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(t('common.error'), 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        Alert.alert(t('common.error'), error.message);
      } else {
        router.replace('/(tabs)');
      }
    } catch (error) {
      Alert.alert(t('common.error'), 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: Platform.OS === 'web' ? window.location.origin : 'kohtfit://auth/callback',
        },
      });

      if (error) {
        Alert.alert(t('common.error'), error.message);
      }
    } catch (error) {
      Alert.alert(t('common.error'), 'An unexpected error occurred');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-6 justify-center">
          {/* Back Button */}
          <Pressable
            onPress={() => router.back()}
            className="absolute top-4 left-6 p-2"
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>

          {/* Logo */}
          <View className="items-center mb-12">
            <FontAwesome5 name="dumbbell" size={48} color="#ef4444" />
            <Text className="mt-4 text-3xl font-bold text-white">KOHTFIT</Text>
            <Text className="mt-2 text-dark-400">{t('common.welcome')}</Text>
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
          <View className="mb-6">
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

          {/* Login Button */}
          <Pressable
            onPress={handleLogin}
            disabled={loading}
            className={`py-4 rounded-xl ${loading ? 'bg-primary-600' : 'bg-primary-500'}`}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-lg font-bold text-center text-white">
                {t('common.login')}
              </Text>
            )}
          </Pressable>

          {/* Divider */}
          <View className="flex-row items-center my-8">
            <View className="flex-1 h-px bg-dark-700" />
            <Text className="mx-4 text-dark-500">or</Text>
            <View className="flex-1 h-px bg-dark-700" />
          </View>

          {/* Social Login */}
          <View className="gap-4">
            <Pressable
              onPress={() => handleSocialLogin('google')}
              className="flex-row items-center justify-center py-4 bg-white rounded-xl"
            >
              <FontAwesome5 name="google" size={20} color="#DB4437" />
              <Text className="ml-3 font-semibold text-dark-900">
                Continue with Google
              </Text>
            </Pressable>

            <Pressable
              onPress={() => handleSocialLogin('facebook')}
              className="flex-row items-center justify-center py-4 bg-[#1877F2] rounded-xl"
            >
              <FontAwesome5 name="facebook" size={20} color="#fff" />
              <Text className="ml-3 font-semibold text-white">
                Continue with Facebook
              </Text>
            </Pressable>
          </View>

          {/* Sign Up Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-dark-400">Don't have an account? </Text>
            <Link href="/(auth)/signup" asChild>
              <Pressable>
                <Text className="font-semibold text-primary-500">
                  {t('common.signup')}
                </Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
