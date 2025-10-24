import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags?: string[];
  editor_id: string;
  editor?: {
    id: string;
    name: string;
    profile_image_url?: string;
  };
  image_url?: string;
  is_featured?: boolean;
  is_popular?: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}
