import { View, Text, ScrollView, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';

const SAMPLE_MEALS = [
  {
    id: '1',
    type: 'breakfast',
    name: 'Oatmeal with Banana',
    nameTh: 'ข้าวโอ๊ตกับกล้วย',
    calories: 350,
    protein: 12,
    carbs: 58,
    fat: 8,
    time: '07:30',
  },
  {
    id: '2',
    type: 'lunch',
    name: 'Grilled Chicken Breast with Rice',
    nameTh: 'อกไก่ย่างกับข้าว',
    calories: 520,
    protein: 45,
    carbs: 55,
    fat: 12,
    time: '12:00',
  },
  {
    id: '3',
    type: 'snacks',
    name: 'Protein Shake',
    nameTh: 'โปรตีนเชค',
    calories: 180,
    protein: 30,
    carbs: 8,
    fat: 3,
    time: '15:30',
  },
];

export default function NutritionScreen() {
  const { t, i18n } = useTranslation();
  const isThaiLang = i18n.language === 'th';

  // Mock data for today's nutrition
  const todayStats = {
    calories: { current: 1050, target: 2200 },
    protein: { current: 87, target: 180 },
    carbs: { current: 121, target: 275 },
    fat: { current: 23, target: 73 },
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900" edges={['bottom']}>
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="pt-4 pb-2">
          <Text className="text-2xl font-bold text-white">{t('nutrition.title')}</Text>
        </View>

        {/* Calorie Summary */}
        <View className="p-6 mb-6 rounded-2xl bg-dark-800">
          <Text className="text-dark-400">{t('nutrition.todayCalories')}</Text>
          <View className="flex-row items-end mt-2">
            <Text className="text-4xl font-bold text-white">
              {todayStats.calories.current}
            </Text>
            <Text className="mb-1 ml-2 text-dark-400">
              / {todayStats.calories.target} kcal
            </Text>
          </View>

          {/* Progress Bar */}
          <View className="h-3 mt-4 overflow-hidden rounded-full bg-dark-700">
            <View
              className="h-full bg-primary-500 rounded-full"
              style={{
                width: `${Math.min(
                  (todayStats.calories.current / todayStats.calories.target) * 100,
                  100
                )}%`,
              }}
            />
          </View>

          {/* Macros */}
          <View className="flex-row mt-6 gap-4">
            <MacroProgress
              label={t('nutrition.protein')}
              current={todayStats.protein.current}
              target={todayStats.protein.target}
              color="#3b82f6"
              unit="g"
            />
            <MacroProgress
              label={t('nutrition.carbs')}
              current={todayStats.carbs.current}
              target={todayStats.carbs.target}
              color="#fbbf24"
              unit="g"
            />
            <MacroProgress
              label={t('nutrition.fat')}
              current={todayStats.fat.current}
              target={todayStats.fat.target}
              color="#ef4444"
              unit="g"
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View className="flex-row gap-4 mb-6">
          <Pressable className="flex-1 flex-row items-center justify-center py-4 rounded-xl bg-primary-500">
            <MaterialCommunityIcons name="camera" size={24} color="#fff" />
            <Text className="ml-2 font-bold text-white">{t('nutrition.scanFood')}</Text>
          </Pressable>
          <Pressable className="flex-1 flex-row items-center justify-center py-4 border-2 rounded-xl border-dark-600">
            <Ionicons name="add" size={24} color="#fff" />
            <Text className="ml-2 font-bold text-white">{t('nutrition.manualEntry')}</Text>
          </Pressable>
        </View>

        {/* Today's Meals */}
        <Text className="mb-4 text-lg font-bold text-white">{t('nutrition.meals')}</Text>

        {/* Meal Sections */}
        <MealSection
          title={t('nutrition.breakfast')}
          icon="sunny-outline"
          meals={SAMPLE_MEALS.filter((m) => m.type === 'breakfast')}
          isThaiLang={isThaiLang}
        />
        <MealSection
          title={t('nutrition.lunch')}
          icon="partly-sunny-outline"
          meals={SAMPLE_MEALS.filter((m) => m.type === 'lunch')}
          isThaiLang={isThaiLang}
        />
        <MealSection
          title={t('nutrition.dinner')}
          icon="moon-outline"
          meals={SAMPLE_MEALS.filter((m) => m.type === 'dinner')}
          isThaiLang={isThaiLang}
        />
        <MealSection
          title={t('nutrition.snacks')}
          icon="cafe-outline"
          meals={SAMPLE_MEALS.filter((m) => m.type === 'snacks')}
          isThaiLang={isThaiLang}
        />

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}

function MacroProgress({
  label,
  current,
  target,
  color,
  unit,
}: {
  label: string;
  current: number;
  target: number;
  color: string;
  unit: string;
}) {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <View className="flex-1">
      <View className="flex-row items-center justify-between mb-1">
        <Text className="text-xs text-dark-400">{label}</Text>
        <Text className="text-xs text-dark-400">
          {current}/{target}
          {unit}
        </Text>
      </View>
      <View className="h-2 overflow-hidden rounded-full bg-dark-700">
        <View
          className="h-full rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

function MealSection({
  title,
  icon,
  meals,
  isThaiLang,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  meals: typeof SAMPLE_MEALS;
  isThaiLang: boolean;
}) {
  return (
    <View className="mb-4">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <Ionicons name={icon} size={20} color="#64748b" />
          <Text className="ml-2 font-semibold text-white">{title}</Text>
        </View>
        <Pressable className="flex-row items-center">
          <Ionicons name="add-circle-outline" size={24} color="#ef4444" />
        </Pressable>
      </View>

      {meals.length === 0 ? (
        <Pressable className="items-center py-6 border-2 border-dashed rounded-xl border-dark-700">
          <Ionicons name="add" size={32} color="#64748b" />
          <Text className="mt-2 text-dark-500">Add food</Text>
        </Pressable>
      ) : (
        <View className="gap-2">
          {meals.map((meal) => (
            <View key={meal.id} className="flex-row items-center p-4 rounded-xl bg-dark-800">
              <View className="flex-1">
                <Text className="font-medium text-white">
                  {isThaiLang ? meal.nameTh : meal.name}
                </Text>
                <Text className="text-sm text-dark-400">
                  P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fat}g
                </Text>
              </View>
              <View className="items-end">
                <Text className="font-bold text-primary-500">{meal.calories} kcal</Text>
                <Text className="text-xs text-dark-500">{meal.time}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
