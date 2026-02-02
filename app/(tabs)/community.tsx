import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';

const SAMPLE_POSTS = [
  {
    id: '1',
    author: 'John D.',
    avatar: 'J',
    type: 'question',
    title: 'Form check: Deadlift',
    titleTh: 'ตรวจท่า: Deadlift',
    content: 'Can someone check my deadlift form? I feel some lower back discomfort.',
    contentTh: 'ช่วยดูท่า Deadlift ให้หน่อยครับ รู้สึกปวดหลังส่วนล่างครับ',
    hasVideo: true,
    likes: 12,
    comments: 8,
    timeAgo: '2h',
  },
  {
    id: '2',
    author: 'Sarah M.',
    avatar: 'S',
    type: 'progress',
    title: 'First 100kg squat!',
    titleTh: 'Squat 100kg ครั้งแรก!',
    content: 'Finally hit my goal of squatting 100kg! It took me 8 months but I did it.',
    contentTh: 'ในที่สุดก็ทำได้! Squat 100kg ใช้เวลา 8 เดือนครับ',
    hasVideo: false,
    likes: 45,
    comments: 15,
    timeAgo: '5h',
  },
  {
    id: '3',
    author: 'Mike T.',
    avatar: 'M',
    type: 'question',
    title: 'Best exercises for bigger biceps?',
    titleTh: 'ท่าไหนดีสำหรับ biceps ใหญ่ขึ้น?',
    content: 'What are your favorite bicep exercises? Looking to add some variety.',
    contentTh: 'ท่าไหนดีสำหรับเพิ่มขนาด biceps ครับ? อยากเพิ่มความหลากหลาย',
    hasVideo: false,
    likes: 8,
    comments: 22,
    timeAgo: '8h',
  },
  {
    id: '4',
    author: 'Lisa K.',
    avatar: 'L',
    type: 'question',
    title: 'Meal prep tips?',
    titleTh: 'เทคนิค meal prep?',
    content: 'How do you guys meal prep for the week? Need some inspiration.',
    contentTh: 'เตรียมอาหารประจำสัปดาห์ยังไงกันบ้างครับ? ขอแรงบันดาลใจหน่อย',
    hasVideo: false,
    likes: 20,
    comments: 18,
    timeAgo: '12h',
  },
];

const FILTERS = ['all', 'questions', 'progress', 'form-check'] as const;

export default function CommunityScreen() {
  const { t, i18n } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('all');
  const isThaiLang = i18n.language === 'th';

  const filteredPosts =
    activeFilter === 'all'
      ? SAMPLE_POSTS
      : SAMPLE_POSTS.filter((p) =>
          activeFilter === 'form-check'
            ? p.type === 'question' && p.hasVideo
            : p.type === activeFilter.replace('-', '')
        );

  return (
    <SafeAreaView className="flex-1 bg-dark-900" edges={['bottom']}>
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <Text className="text-2xl font-bold text-white">{t('community.title')}</Text>
        </View>

        {/* Search Bar */}
        <View className="px-4 mb-4">
          <View className="flex-row items-center px-4 py-3 rounded-xl bg-dark-800">
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              className="flex-1 ml-3 text-white"
              placeholder={isThaiLang ? 'ค้นหาโพสต์...' : 'Search posts...'}
              placeholderTextColor="#64748b"
            />
          </View>
        </View>

        {/* Post Types */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mb-4"
          contentContainerStyle={{ gap: 8 }}
        >
          {FILTERS.map((filter) => (
            <Pressable
              key={filter}
              onPress={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full ${
                activeFilter === filter ? 'bg-primary-500' : 'bg-dark-800'
              }`}
            >
              <Text
                className={`font-medium capitalize ${
                  activeFilter === filter ? 'text-white' : 'text-dark-300'
                }`}
              >
                {filter === 'all'
                  ? isThaiLang
                    ? 'ทั้งหมด'
                    : 'All'
                  : filter === 'form-check'
                  ? isThaiLang
                    ? 'ตรวจท่า'
                    : 'Form Check'
                  : filter === 'questions'
                  ? isThaiLang
                    ? 'คำถาม'
                    : 'Questions'
                  : isThaiLang
                  ? 'ความก้าวหน้า'
                  : 'Progress'}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* New Post Button */}
        <Pressable className="flex-row items-center mx-4 mb-4 p-4 rounded-xl bg-primary-500/20 border-2 border-primary-500/50">
          <Ionicons name="add-circle" size={24} color="#ef4444" />
          <Text className="ml-3 font-semibold text-primary-500">{t('community.newPost')}</Text>
        </Pressable>

        {/* Posts */}
        <View className="px-4 gap-4 pb-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} isThaiLang={isThaiLang} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PostCard({
  post,
  isThaiLang,
}: {
  post: (typeof SAMPLE_POSTS)[0];
  isThaiLang: boolean;
}) {
  const { t } = useTranslation();

  return (
    <Pressable className="p-4 rounded-2xl bg-dark-800 active:bg-dark-700">
      {/* Author */}
      <View className="flex-row items-center mb-3">
        <View className="items-center justify-center w-10 h-10 mr-3 rounded-full bg-primary-500">
          <Text className="font-bold text-white">{post.avatar}</Text>
        </View>
        <View className="flex-1">
          <Text className="font-semibold text-white">{post.author}</Text>
          <Text className="text-xs text-dark-500">{post.timeAgo}</Text>
        </View>
        <View
          className={`px-2 py-1 rounded-full ${
            post.type === 'progress' ? 'bg-green-500/20' : 'bg-blue-500/20'
          }`}
        >
          <Text
            className={`text-xs font-medium ${
              post.type === 'progress' ? 'text-green-500' : 'text-blue-500'
            }`}
          >
            {post.type === 'progress'
              ? isThaiLang
                ? 'ความก้าวหน้า'
                : 'Progress'
              : isThaiLang
              ? 'คำถาม'
              : 'Question'}
          </Text>
        </View>
      </View>

      {/* Content */}
      <Text className="mb-2 text-lg font-bold text-white">
        {isThaiLang ? post.titleTh : post.title}
      </Text>
      <Text className="text-dark-300">{isThaiLang ? post.contentTh : post.content}</Text>

      {/* Video Indicator */}
      {post.hasVideo && (
        <View className="flex-row items-center mt-3 p-3 rounded-xl bg-dark-700">
          <Ionicons name="videocam" size={20} color="#ef4444" />
          <Text className="ml-2 text-dark-300">
            {isThaiLang ? 'มีวิดีโอแนบ' : 'Video attached'}
          </Text>
        </View>
      )}

      {/* Actions */}
      <View className="flex-row items-center mt-4 pt-3 border-t border-dark-700 gap-6">
        <Pressable className="flex-row items-center">
          <Ionicons name="heart-outline" size={20} color="#64748b" />
          <Text className="ml-1 text-dark-400">{post.likes}</Text>
        </Pressable>
        <Pressable className="flex-row items-center">
          <Ionicons name="chatbubble-outline" size={20} color="#64748b" />
          <Text className="ml-1 text-dark-400">{post.comments}</Text>
        </Pressable>
        <Pressable className="flex-row items-center">
          <Ionicons name="share-outline" size={20} color="#64748b" />
        </Pressable>
      </View>
    </Pressable>
  );
}
