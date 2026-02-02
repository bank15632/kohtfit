import 'react-native-url-polyfill/dist/polyfill';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// TODO: Replace with your actual Supabase credentials
// Get these from: https://supabase.com/dashboard -> Your Project -> Settings -> API
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

// Custom storage for React Native
const ExpoSecureStoreAdapter = {
  getItem: async (key: string) => {
    return AsyncStorage.getItem(key);
  },
  setItem: async (key: string, value: string) => {
    await AsyncStorage.setItem(key, value);
  },
  removeItem: async (key: string) => {
    await AsyncStorage.removeItem(key);
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});

// Database types will be generated from Supabase
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
        };
        Update: {
          full_name?: string | null;
          avatar_url?: string | null;
        };
      };
      programs: {
        Row: {
          id: string;
          title: string;
          title_th: string;
          description: string;
          description_th: string;
          type: 'hypertrophy' | 'powerlifting' | 'olympic' | 'calisthenics';
          duration_weeks: number;
          days_per_week: number;
          coach_id: string;
          price: number;
          is_free: boolean;
          image_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['programs']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['programs']['Insert']>;
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          plan: 'basic' | 'pro' | 'elite';
          status: 'active' | 'cancelled' | 'expired';
          stripe_subscription_id: string | null;
          current_period_start: string;
          current_period_end: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['subscriptions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['subscriptions']['Insert']>;
      };
      workout_logs: {
        Row: {
          id: string;
          user_id: string;
          program_id: string;
          exercise_name: string;
          sets: number;
          reps: number;
          weight: number;
          notes: string | null;
          completed_at: string;
        };
        Insert: Omit<Database['public']['Tables']['workout_logs']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['workout_logs']['Insert']>;
      };
      nutrition_logs: {
        Row: {
          id: string;
          user_id: string;
          meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snacks';
          food_name: string;
          calories: number;
          protein: number;
          carbs: number;
          fat: number;
          image_url: string | null;
          logged_at: string;
        };
        Insert: Omit<Database['public']['Tables']['nutrition_logs']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['nutrition_logs']['Insert']>;
      };
    };
  };
};
