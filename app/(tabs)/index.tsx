import { View, Text, ScrollView, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const { t } = useTranslation();

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row items-center justify-between py-4">
          <View>
            <Text className="text-lg text-dark-400">{t('common.welcome')}</Text>
            <Text className="text-2xl font-bold text-white">KOHTFIT</Text>
          </View>
          <Pressable className="p-2">
            <Ionicons name="notifications-outline" size={24} color="#fff" />
          </Pressable>
        </View>

        {/* Today's Workout Card */}
        <View className="p-6 mb-6 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500">
          <Text className="text-lg text-primary-100">{t('workout.title')}</Text>
          <Text className="mt-2 text-2xl font-bold text-white">Push Day - Chest & Shoulders</Text>
          <View className="flex-row items-center mt-4 gap-4">
            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={18} color="#fecaca" />
              <Text className="ml-1 text-primary-100">60 min</Text>
            </View>
            <View className="flex-row items-center">
              <MaterialCommunityIcons name="dumbbell" size={18} color="#fecaca" />
              <Text className="ml-1 text-primary-100">8 exercises</Text>
            </View>
          </View>
          <Pressable className="flex-row items-center justify-center mt-6 py-3 bg-white rounded-xl">
            <Ionicons name="play" size={20} color="#ef4444" />
            <Text className="ml-2 font-bold text-primary-500">{t('workout.startWorkout')}</Text>
          </Pressable>
        </View>

        {/* Quick Stats */}
        <Text className="mb-4 text-lg font-bold text-white">Today's Progress</Text>
        <View className="flex-row gap-4 mb-6">
          {/* Calories */}
          <View className="flex-1 p-4 rounded-xl bg-dark-800">
            <View className="items-center justify-center w-10 h-10 mb-2 rounded-full bg-orange-500/20">
              <MaterialCommunityIcons name="fire" size={20} color="#f97316" />
            </View>
            <Text className="text-2xl font-bold text-white">1,850</Text>
            <Text className="text-sm text-dark-400">/ 2,200 kcal</Text>
          </View>

          {/* Protein */}
          <View className="flex-1 p-4 rounded-xl bg-dark-800">
            <View className="items-center justify-center w-10 h-10 mb-2 rounded-full bg-blue-500/20">
              <MaterialCommunityIcons name="food-steak" size={20} color="#3b82f6" />
            </View>
            <Text className="text-2xl font-bold text-white">125g</Text>
            <Text className="text-sm text-dark-400">/ 180g protein</Text>
          </View>

          {/* Workouts */}
          <View className="flex-1 p-4 rounded-xl bg-dark-800">
            <View className="items-center justify-center w-10 h-10 mb-2 rounded-full bg-green-500/20">
              <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
            </View>
            <Text className="text-2xl font-bold text-white">4/5</Text>
            <Text className="text-sm text-dark-400">workouts</Text>
          </View>
        </View>

        {/* Recent PRs */}
        <Text className="mb-4 text-lg font-bold text-white">Recent PRs 🏆</Text>
        <View className="gap-3 mb-6">
          <PRCard exercise="Bench Press" weight={100} unit="kg" date="2 days ago" />
          <PRCard exercise="Squat" weight={140} unit="kg" date="5 days ago" />
          <PRCard exercise="Deadlift" weight={180} unit="kg" date="1 week ago" />
        </View>

        {/* Quick Actions */}
        <Text className="mb-4 text-lg font-bold text-white">Quick Actions</Text>
        <View className="flex-row flex-wrap gap-4 mb-8">
          <Link href="/(tabs)/nutrition" asChild>
            <Pressable className="flex-1 min-w-[45%] p-4 rounded-xl bg-dark-800 active:bg-dark-700">
              <MaterialCommunityIcons name="camera" size={24} color="#fbbf24" />
              <Text className="mt-2 font-semibold text-white">{t('nutrition.scanFood')}</Text>
            </Pressable>
          </Link>

          <Link href="/(tabs)/programs" asChild>
            <Pressable className="flex-1 min-w-[45%] p-4 rounded-xl bg-dark-800 active:bg-dark-700">
              <MaterialCommunityIcons name="clipboard-list" size={24} color="#ef4444" />
              <Text className="mt-2 font-semibold text-white">{t('nav.programs')}</Text>
            </Pressable>
          </Link>

          <Link href="/(tabs)/community" asChild>
            <Pressable className="flex-1 min-w-[45%] p-4 rounded-xl bg-dark-800 active:bg-dark-700">
              <Ionicons name="chatbubbles" size={24} color="#3b82f6" />
              <Text className="mt-2 font-semibold text-white">{t('community.askQuestion')}</Text>
            </Pressable>
          </Link>

          <Pressable className="flex-1 min-w-[45%] p-4 rounded-xl bg-dark-800 active:bg-dark-700">
            <Ionicons name="trending-up" size={24} color="#22c55e" />
            <Text className="mt-2 font-semibold text-white">{t('profile.myProgress')}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PRCard({
  exercise,
  weight,
  unit,
  date,
}: {
  exercise: string;
  weight: number;
  unit: string;
  date: string;
}) {
  return (
    <View className="flex-row items-center p-4 rounded-xl bg-dark-800">
      <View className="items-center justify-center w-12 h-12 mr-4 rounded-full bg-accent-gold/20">
        <FontAwesome5 name="trophy" size={20} color="#fbbf24" />
      </View>
      <View className="flex-1">
        <Text className="font-semibold text-white">{exercise}</Text>
        <Text className="text-sm text-dark-400">{date}</Text>
      </View>
      <Text className="text-xl font-bold text-accent-gold">
        {weight} {unit}
      </Text>
    </View>
  );
}
