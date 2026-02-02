import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { router } from 'expo-router';
import { setLanguage } from '../../lib/i18n';
import { supabase } from '../../lib/supabase';

export default function ProfileScreen() {
  const { t, i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const isThaiLang = i18n.language === 'th';

  const handleLanguageChange = async () => {
    const newLang = isThaiLang ? 'en' : 'th';
    await setLanguage(newLang);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/');
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900" edges={['bottom']}>
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="pt-4 pb-2">
          <Text className="text-2xl font-bold text-white">{t('profile.title')}</Text>
        </View>

        {/* Profile Card */}
        <View className="items-center p-6 mb-6 rounded-2xl bg-dark-800">
          <View className="items-center justify-center w-24 h-24 mb-4 rounded-full bg-primary-500">
            <Text className="text-3xl font-bold text-white">JD</Text>
          </View>
          <Text className="text-xl font-bold text-white">John Doe</Text>
          <Text className="text-dark-400">john@example.com</Text>

          {/* Subscription Badge */}
          <View className="flex-row items-center mt-4 px-4 py-2 rounded-full bg-accent-gold/20">
            <MaterialCommunityIcons name="crown" size={16} color="#fbbf24" />
            <Text className="ml-2 font-semibold text-accent-gold">Pro Member</Text>
          </View>

          <Pressable className="mt-4">
            <Text className="text-primary-500">{t('common.edit')} Profile</Text>
          </Pressable>
        </View>

        {/* Stats */}
        <View className="flex-row gap-4 mb-6">
          <View className="flex-1 items-center p-4 rounded-xl bg-dark-800">
            <Text className="text-2xl font-bold text-white">24</Text>
            <Text className="text-sm text-dark-400">Workouts</Text>
          </View>
          <View className="flex-1 items-center p-4 rounded-xl bg-dark-800">
            <Text className="text-2xl font-bold text-white">8</Text>
            <Text className="text-sm text-dark-400">{t('programs.weeks')}</Text>
          </View>
          <View className="flex-1 items-center p-4 rounded-xl bg-dark-800">
            <Text className="text-2xl font-bold text-white">5</Text>
            <Text className="text-sm text-dark-400">PRs</Text>
          </View>
        </View>

        {/* Menu Sections */}
        <Text className="mb-3 text-sm font-semibold text-dark-500 uppercase">
          {isThaiLang ? 'บัญชีของฉัน' : 'My Account'}
        </Text>
        <View className="mb-6 rounded-2xl bg-dark-800 overflow-hidden">
          <MenuItem
            icon="clipboard-list"
            iconType="material"
            label={t('profile.myPrograms')}
            onPress={() => {}}
          />
          <MenuItem
            icon="trending-up"
            label={t('profile.myProgress')}
            onPress={() => {}}
          />
          <MenuItem
            icon="card"
            label={t('profile.subscription')}
            onPress={() => {}}
            badge="Pro"
          />
        </View>

        <Text className="mb-3 text-sm font-semibold text-dark-500 uppercase">
          {t('profile.settings')}
        </Text>
        <View className="mb-6 rounded-2xl bg-dark-800 overflow-hidden">
          <MenuItem
            icon="globe"
            label={t('profile.language')}
            onPress={handleLanguageChange}
            rightElement={
              <Text className="text-dark-400">{isThaiLang ? 'ไทย' : 'English'}</Text>
            }
          />
          <MenuItem
            icon="notifications"
            label={t('profile.notifications')}
            rightElement={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#334155', true: '#ef4444' }}
                thumbColor="#fff"
              />
            }
          />
          <MenuItem
            icon="moon"
            label={t('profile.darkMode')}
            rightElement={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#334155', true: '#ef4444' }}
                thumbColor="#fff"
              />
            }
          />
        </View>

        <Text className="mb-3 text-sm font-semibold text-dark-500 uppercase">
          {isThaiLang ? 'อื่นๆ' : 'Other'}
        </Text>
        <View className="mb-6 rounded-2xl bg-dark-800 overflow-hidden">
          <MenuItem
            icon="help-circle"
            label={t('profile.helpSupport')}
            onPress={() => {}}
          />
          <MenuItem
            icon="document-text"
            label={isThaiLang ? 'ข้อกำหนดการใช้งาน' : 'Terms of Service'}
            onPress={() => {}}
          />
          <MenuItem
            icon="shield-checkmark"
            label={isThaiLang ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy'}
            onPress={() => {}}
          />
        </View>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          className="flex-row items-center justify-center py-4 mb-8 rounded-xl bg-red-500/20"
        >
          <Ionicons name="log-out-outline" size={20} color="#ef4444" />
          <Text className="ml-2 font-semibold text-red-500">{t('common.logout')}</Text>
        </Pressable>

        {/* Version */}
        <Text className="mb-8 text-center text-dark-600">KOHTFIT v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({
  icon,
  iconType = 'ionicons',
  label,
  onPress,
  badge,
  rightElement,
}: {
  icon: string;
  iconType?: 'ionicons' | 'material';
  label: string;
  onPress?: () => void;
  badge?: string;
  rightElement?: React.ReactNode;
}) {
  const IconComponent =
    iconType === 'material' ? MaterialCommunityIcons : Ionicons;

  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center px-4 py-4 border-b border-dark-700 last:border-b-0 active:bg-dark-700"
    >
      <IconComponent name={icon as any} size={22} color="#64748b" />
      <Text className="flex-1 ml-3 text-white">{label}</Text>
      {badge && (
        <View className="px-2 py-1 mr-2 rounded-full bg-accent-gold/20">
          <Text className="text-xs font-semibold text-accent-gold">{badge}</Text>
        </View>
      )}
      {rightElement || <Ionicons name="chevron-forward" size={20} color="#64748b" />}
    </Pressable>
  );
}
