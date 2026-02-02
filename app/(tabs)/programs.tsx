import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';

type ProgramType = 'all' | 'hypertrophy' | 'powerlifting' | 'olympic' | 'calisthenics';

const PROGRAMS = [
  {
    id: '1',
    type: 'hypertrophy',
    title: 'Hypertrophy Fundamentals',
    titleTh: 'พื้นฐาน Hypertrophy',
    description: 'Build muscle mass with proven techniques',
    descriptionTh: 'สร้างกล้ามเนื้อด้วยเทคนิคที่พิสูจน์แล้ว',
    coach: 'Coach Mike',
    weeks: 12,
    daysPerWeek: 5,
    level: 'Intermediate',
    isFree: false,
    price: 599,
  },
  {
    id: '2',
    type: 'powerlifting',
    title: 'Powerlifting Strength',
    titleTh: 'พลัง Powerlifting',
    description: 'Maximize your Squat, Bench, Deadlift',
    descriptionTh: 'เพิ่มพลัง Squat, Bench, Deadlift',
    coach: 'Coach Sarah',
    weeks: 16,
    daysPerWeek: 4,
    level: 'Advanced',
    isFree: false,
    price: 799,
  },
  {
    id: '3',
    type: 'olympic',
    title: 'Olympic Lifting Basics',
    titleTh: 'พื้นฐาน Olympic Lifting',
    description: 'Learn Snatch and Clean & Jerk properly',
    descriptionTh: 'เรียนรู้ Snatch และ Clean & Jerk อย่างถูกต้อง',
    coach: 'Coach Alex',
    weeks: 12,
    daysPerWeek: 5,
    level: 'Beginner',
    isFree: true,
    price: 0,
  },
  {
    id: '4',
    type: 'calisthenics',
    title: 'Bodyweight Mastery',
    titleTh: 'เชี่ยวชาญการใช้น้ำหนักตัว',
    description: 'Master advanced bodyweight movements',
    descriptionTh: 'เชี่ยวชาญท่าขั้นสูงด้วยน้ำหนักตัว',
    coach: 'Coach Tom',
    weeks: 8,
    daysPerWeek: 4,
    level: 'All Levels',
    isFree: false,
    price: 499,
  },
  {
    id: '5',
    type: 'hypertrophy',
    title: 'Advanced Hypertrophy',
    titleTh: 'Hypertrophy ขั้นสูง',
    description: 'Take your physique to the next level',
    descriptionTh: 'พัฒนาร่างกายไปอีกขั้น',
    coach: 'Coach Mike',
    weeks: 16,
    daysPerWeek: 6,
    level: 'Advanced',
    isFree: false,
    price: 999,
  },
];

const FILTERS: { key: ProgramType; label: string; labelTh: string }[] = [
  { key: 'all', label: 'All', labelTh: 'ทั้งหมด' },
  { key: 'hypertrophy', label: 'Hypertrophy', labelTh: 'Hypertrophy' },
  { key: 'powerlifting', label: 'Powerlifting', labelTh: 'Powerlifting' },
  { key: 'olympic', label: 'Olympic', labelTh: 'Olympic' },
  { key: 'calisthenics', label: 'Calisthenics', labelTh: 'Calisthenics' },
];

export default function ProgramsScreen() {
  const { t, i18n } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<ProgramType>('all');
  const isThaiLang = i18n.language === 'th';

  const filteredPrograms =
    activeFilter === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.type === activeFilter);

  return (
    <SafeAreaView className="flex-1 bg-dark-900" edges={['bottom']}>
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <Text className="text-2xl font-bold text-white">{t('programs.title')}</Text>
          <Text className="mt-1 text-dark-400">
            {isThaiLang
              ? 'เลือกโปรแกรมที่เหมาะกับเป้าหมายของคุณ'
              : 'Choose a program that fits your goals'}
          </Text>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 py-4"
          contentContainerStyle={{ gap: 8 }}
        >
          {FILTERS.map((filter) => (
            <Pressable
              key={filter.key}
              onPress={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full ${
                activeFilter === filter.key ? 'bg-primary-500' : 'bg-dark-800'
              }`}
            >
              <Text
                className={`font-medium ${
                  activeFilter === filter.key ? 'text-white' : 'text-dark-300'
                }`}
              >
                {isThaiLang ? filter.labelTh : filter.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Programs List */}
        <View className="px-4 gap-4 pb-8">
          {filteredPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              isThaiLang={isThaiLang}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProgramCard({
  program,
  isThaiLang,
}: {
  program: (typeof PROGRAMS)[0];
  isThaiLang: boolean;
}) {
  const { t } = useTranslation();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hypertrophy':
        return <MaterialCommunityIcons name="arm-flex" size={24} color="#ef4444" />;
      case 'powerlifting':
        return <MaterialCommunityIcons name="weight" size={24} color="#3b82f6" />;
      case 'olympic':
        return <MaterialCommunityIcons name="weight-lifter" size={24} color="#fbbf24" />;
      case 'calisthenics':
        return <MaterialCommunityIcons name="human-handsup" size={24} color="#22c55e" />;
      default:
        return <MaterialCommunityIcons name="dumbbell" size={24} color="#ef4444" />;
    }
  };

  return (
    <Pressable className="p-4 rounded-2xl bg-dark-800 active:bg-dark-700">
      <View className="flex-row items-start">
        {/* Icon */}
        <View className="items-center justify-center w-14 h-14 mr-4 rounded-xl bg-dark-700">
          {getTypeIcon(program.type)}
        </View>

        {/* Content */}
        <View className="flex-1">
          <View className="flex-row items-center justify-between">
            <Text className="text-lg font-bold text-white">
              {isThaiLang ? program.titleTh : program.title}
            </Text>
            {program.isFree && (
              <View className="px-2 py-1 rounded-full bg-green-500/20">
                <Text className="text-xs font-semibold text-green-500">FREE</Text>
              </View>
            )}
          </View>

          <Text className="mt-1 text-dark-400">
            {isThaiLang ? program.descriptionTh : program.description}
          </Text>

          {/* Meta */}
          <View className="flex-row items-center mt-3 gap-4">
            <View className="flex-row items-center">
              <Ionicons name="person-outline" size={14} color="#64748b" />
              <Text className="ml-1 text-xs text-dark-500">{program.coach}</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="calendar-outline" size={14} color="#64748b" />
              <Text className="ml-1 text-xs text-dark-500">
                {program.weeks} {t('programs.weeks')}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="fitness-outline" size={14} color="#64748b" />
              <Text className="ml-1 text-xs text-dark-500">
                {program.daysPerWeek} {t('programs.daysPerWeek')}
              </Text>
            </View>
          </View>

          {/* Price & Button */}
          <View className="flex-row items-center justify-between mt-4">
            <Text className="text-lg font-bold text-primary-500">
              {program.isFree ? 'FREE' : `฿${program.price}`}
            </Text>
            <Pressable className="px-4 py-2 rounded-lg bg-primary-500">
              <Text className="font-semibold text-white">{t('programs.startProgram')}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
