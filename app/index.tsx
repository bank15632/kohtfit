import { View, Text, ScrollView, Pressable, Image, useWindowDimensions } from 'react-native';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { setLanguage } from '../lib/i18n';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LandingPage() {
  const { t, i18n } = useTranslation();
  const { width } = useWindowDimensions();
  const isWeb = width > 768;
  const [currentLang, setCurrentLang] = useState(i18n.language);

  const toggleLanguage = async () => {
    const newLang = currentLang === 'th' ? 'en' : 'th';
    await setLanguage(newLang);
    setCurrentLang(newLang);
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <ScrollView className="flex-1">
        {/* Header / Navigation */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-dark-900/95">
          {/* Logo */}
          <View className="flex-row items-center">
            <FontAwesome5 name="dumbbell" size={24} color="#ef4444" />
            <Text className="ml-2 text-2xl font-bold text-white">KOHTFIT</Text>
          </View>

          {/* Nav Links (Web only) */}
          {isWeb && (
            <View className="flex-row items-center gap-8">
              <Link href="/(tabs)/programs" asChild>
                <Pressable>
                  <Text className="text-dark-200 hover:text-white">{t('nav.programs')}</Text>
                </Pressable>
              </Link>
              <Link href="/(tabs)/nutrition" asChild>
                <Pressable>
                  <Text className="text-dark-200 hover:text-white">{t('nav.nutrition')}</Text>
                </Pressable>
              </Link>
              <Link href="/(tabs)/community" asChild>
                <Pressable>
                  <Text className="text-dark-200 hover:text-white">{t('nav.community')}</Text>
                </Pressable>
              </Link>
            </View>
          )}

          {/* Right side - Language & Auth */}
          <View className="flex-row items-center gap-4">
            {/* Language Toggle */}
            <Pressable
              onPress={toggleLanguage}
              className="flex-row items-center px-3 py-2 rounded-full bg-dark-800"
            >
              <Ionicons name="globe-outline" size={18} color="#94a3b8" />
              <Text className="ml-2 text-sm font-medium text-dark-300">
                {currentLang === 'th' ? 'TH' : 'EN'}
              </Text>
            </Pressable>

            {/* Login Button */}
            <Link href="/(auth)/login" asChild>
              <Pressable className="px-4 py-2 rounded-full bg-primary-500">
                <Text className="font-semibold text-white">{t('common.login')}</Text>
              </Pressable>
            </Link>
          </View>
        </View>

        {/* Hero Section */}
        <View className="px-6 py-16 items-center bg-gradient-to-b from-dark-900 to-dark-950">
          <View className={`${isWeb ? 'flex-row items-center max-w-6xl' : 'items-center'}`}>
            {/* Hero Text */}
            <View className={`${isWeb ? 'flex-1 pr-12' : 'items-center'}`}>
              <Text className={`font-bold text-white ${isWeb ? 'text-6xl' : 'text-4xl text-center'}`}>
                {t('landing.heroTitle')}
              </Text>
              <Text className={`mt-4 text-dark-300 ${isWeb ? 'text-xl' : 'text-lg text-center'}`}>
                {t('landing.heroSubtitle')}
              </Text>

              {/* CTA Buttons */}
              <View className={`mt-8 ${isWeb ? 'flex-row gap-4' : 'items-center gap-4'}`}>
                <Link href="/(auth)/signup" asChild>
                  <Pressable className="flex-row items-center px-8 py-4 rounded-xl bg-primary-500">
                    <FontAwesome5 name="rocket" size={18} color="white" />
                    <Text className="ml-3 text-lg font-bold text-white">
                      {t('common.getStarted')}
                    </Text>
                  </Pressable>
                </Link>

                <Link href="/(tabs)/programs" asChild>
                  <Pressable className="flex-row items-center px-8 py-4 border-2 rounded-xl border-dark-600">
                    <Text className="text-lg font-semibold text-white">
                      {t('landing.viewPrograms')}
                    </Text>
                  </Pressable>
                </Link>
              </View>
            </View>

            {/* Hero Image Placeholder */}
            {isWeb && (
              <View className="items-center justify-center w-96 h-96 bg-dark-800 rounded-3xl">
                <FontAwesome5 name="dumbbell" size={120} color="#ef4444" />
                <Text className="mt-4 text-2xl font-bold text-white">KOHTFIT</Text>
              </View>
            )}
          </View>
        </View>

        {/* Features Section */}
        <View className="px-6 py-16 bg-dark-950">
          <Text className="mb-12 text-3xl font-bold text-center text-white">
            {t('landing.featuresTitle')}
          </Text>

          <View className={`${isWeb ? 'flex-row flex-wrap justify-center gap-8 max-w-6xl mx-auto' : 'gap-6'}`}>
            {/* Feature 1 */}
            <FeatureCard
              icon={<MaterialCommunityIcons name="weight-lifter" size={40} color="#ef4444" />}
              title={t('landing.feature1Title')}
              description={t('landing.feature1Desc')}
              isWeb={isWeb}
            />

            {/* Feature 2 */}
            <FeatureCard
              icon={<MaterialCommunityIcons name="food-apple" size={40} color="#fbbf24" />}
              title={t('landing.feature2Title')}
              description={t('landing.feature2Desc')}
              isWeb={isWeb}
            />

            {/* Feature 3 */}
            <FeatureCard
              icon={<Ionicons name="trending-up" size={40} color="#22c55e" />}
              title={t('landing.feature3Title')}
              description={t('landing.feature3Desc')}
              isWeb={isWeb}
            />

            {/* Feature 4 */}
            <FeatureCard
              icon={<Ionicons name="people" size={40} color="#3b82f6" />}
              title={t('landing.feature4Title')}
              description={t('landing.feature4Desc')}
              isWeb={isWeb}
            />
          </View>
        </View>

        {/* Programs Preview */}
        <View className="px-6 py-16 bg-dark-900">
          <Text className="mb-8 text-3xl font-bold text-center text-white">
            {t('programs.title')}
          </Text>

          <ScrollView
            horizontal={isWeb}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16, paddingHorizontal: isWeb ? 24 : 0 }}
          >
            <ProgramCard
              title={t('programs.hypertrophy')}
              description={t('programs.hypertrophyDesc')}
              icon="arm-flex"
              weeks={12}
              days={5}
            />
            <ProgramCard
              title={t('programs.powerlifting')}
              description={t('programs.powerliftingDesc')}
              icon="weight"
              weeks={16}
              days={4}
            />
            <ProgramCard
              title={t('programs.olympicLifting')}
              description={t('programs.olympicLiftingDesc')}
              icon="weight-lifter"
              weeks={12}
              days={5}
            />
            <ProgramCard
              title={t('programs.calisthenics')}
              description={t('programs.calisthenicsDesc')}
              icon="human-handsup"
              weeks={8}
              days={4}
            />
          </ScrollView>
        </View>

        {/* Pricing Section */}
        <View className="px-6 py-16 bg-dark-950">
          <Text className="mb-12 text-3xl font-bold text-center text-white">
            {t('landing.pricingTitle')}
          </Text>

          <View className={`${isWeb ? 'flex-row justify-center gap-8' : 'gap-6'}`}>
            <PricingCard
              title={t('landing.pricingBasic')}
              price={299}
              features={['1 Program', 'Basic Tracking', 'Community Access']}
              isPopular={false}
            />
            <PricingCard
              title={t('landing.pricingPro')}
              price={599}
              features={['All Programs', 'AI Nutrition', 'Priority Support', 'Form Check']}
              isPopular={true}
            />
            <PricingCard
              title={t('landing.pricingElite')}
              price={999}
              features={['Everything in Pro', '1-on-1 Coaching', 'Custom Programs', 'Exclusive Content']}
              isPopular={false}
            />
          </View>
        </View>

        {/* Footer */}
        <View className="px-6 py-12 bg-dark-900 border-t border-dark-800">
          <View className="items-center">
            <View className="flex-row items-center mb-4">
              <FontAwesome5 name="dumbbell" size={20} color="#ef4444" />
              <Text className="ml-2 text-xl font-bold text-white">KOHTFIT</Text>
            </View>
            <Text className="text-dark-400">© 2025 KOHTFIT. All rights reserved.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Feature Card Component
function FeatureCard({
  icon,
  title,
  description,
  isWeb,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  isWeb: boolean;
}) {
  return (
    <View className={`p-6 rounded-2xl bg-dark-800 ${isWeb ? 'w-72' : 'w-full'}`}>
      <View className="items-center justify-center w-16 h-16 mb-4 rounded-xl bg-dark-700">
        {icon}
      </View>
      <Text className="mb-2 text-xl font-bold text-white">{title}</Text>
      <Text className="text-dark-300">{description}</Text>
    </View>
  );
}

// Program Card Component
function ProgramCard({
  title,
  description,
  icon,
  weeks,
  days,
}: {
  title: string;
  description: string;
  icon: string;
  weeks: number;
  days: number;
}) {
  const { t } = useTranslation();

  return (
    <Pressable className="p-6 w-72 rounded-2xl bg-dark-800 active:bg-dark-700">
      <View className="items-center justify-center w-16 h-16 mb-4 rounded-xl bg-primary-500/20">
        <MaterialCommunityIcons name={icon as any} size={32} color="#ef4444" />
      </View>
      <Text className="mb-2 text-xl font-bold text-white">{title}</Text>
      <Text className="mb-4 text-dark-400">{description}</Text>
      <View className="flex-row gap-4">
        <View className="flex-row items-center">
          <Ionicons name="calendar-outline" size={16} color="#64748b" />
          <Text className="ml-1 text-sm text-dark-400">
            {weeks} {t('programs.weeks')}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="fitness-outline" size={16} color="#64748b" />
          <Text className="ml-1 text-sm text-dark-400">
            {days} {t('programs.daysPerWeek')}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

// Pricing Card Component
function PricingCard({
  title,
  price,
  features,
  isPopular,
}: {
  title: string;
  price: number;
  features: string[];
  isPopular: boolean;
}) {
  const { t } = useTranslation();

  return (
    <View
      className={`p-6 rounded-2xl ${
        isPopular ? 'bg-primary-500 border-2 border-primary-400' : 'bg-dark-800'
      } w-72`}
    >
      {isPopular && (
        <View className="absolute px-3 py-1 rounded-full -top-3 left-1/2 -translate-x-1/2 bg-accent-gold">
          <Text className="text-xs font-bold text-dark-900">POPULAR</Text>
        </View>
      )}
      <Text className={`text-xl font-bold ${isPopular ? 'text-white' : 'text-white'}`}>
        {title}
      </Text>
      <View className="flex-row items-end mt-4 mb-6">
        <Text className={`text-4xl font-bold ${isPopular ? 'text-white' : 'text-white'}`}>
          ฿{price}
        </Text>
        <Text className={`ml-1 ${isPopular ? 'text-primary-100' : 'text-dark-400'}`}>
          {t('landing.perMonth')}
        </Text>
      </View>
      <View className="gap-3 mb-6">
        {features.map((feature, index) => (
          <View key={index} className="flex-row items-center">
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={isPopular ? '#fff' : '#22c55e'}
            />
            <Text className={`ml-2 ${isPopular ? 'text-white' : 'text-dark-300'}`}>
              {feature}
            </Text>
          </View>
        ))}
      </View>
      <Pressable
        className={`py-3 rounded-xl ${
          isPopular ? 'bg-white' : 'bg-primary-500'
        }`}
      >
        <Text
          className={`text-center font-bold ${
            isPopular ? 'text-primary-500' : 'text-white'
          }`}
        >
          {t('common.getStarted')}
        </Text>
      </Pressable>
    </View>
  );
}
