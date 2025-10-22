import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image_url: string;
  category: string;
  tags: string[];
  author: string;
  editor_id?: string;
  views: number;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
}

export interface Editor {
  id: string;
  name: string;
  profile_image_url: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface Ad {
  id: string;
  name: string;
  page_type: string;
  position: string;
  image_url: string;
  link_url: string | null;
  alt_text: string | null;
  width: number | null;
  height: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FeaturedPostsConfig {
  id: string;
  section_type: string;
  category: string | null;
  post_ids: string[];
  max_posts: number;
  updated_at: string;
}

