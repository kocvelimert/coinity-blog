# Supabase Storage Buckets Setup

## Required Buckets

You need to create the following storage buckets in your Supabase project:

### 1. **post-thumbnails**
- Purpose: Store blog post thumbnail images
- Public: ✅ Yes
- File size limit: 5MB
- Allowed file types: image/*

### 2. **post-content-images**
- Purpose: Store images used within blog post content
- Public: ✅ Yes
- File size limit: 5MB
- Allowed file types: image/*

### 3. **partner-logos**
- Purpose: Store partner company logos
- Public: ✅ Yes
- File size limit: 2MB
- Allowed file types: image/*

### 4. **editor-profiles**
- Purpose: Store editor profile pictures
- Public: ✅ Yes
- File size limit: 2MB
- Allowed file types: image/*

## Setup Instructions

### Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **New bucket**
4. For each bucket above:
   - Enter the bucket name (exactly as shown above)
   - Set **Public bucket** to ON
   - Click **Create bucket**

### Option 2: Using SQL

Run this SQL in your Supabase SQL Editor:

```sql
-- Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('post-thumbnails', 'post-thumbnails', true),
  ('post-content-images', 'post-content-images', true),
  ('partner-logos', 'partner-logos', true),
  ('editor-profiles', 'editor-profiles', true)
ON CONFLICT (id) DO NOTHING;

-- Set up storage policies for public access
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id IN ('post-thumbnails', 'post-content-images', 'partner-logos', 'editor-profiles') );

CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id IN ('post-thumbnails', 'post-content-images', 'partner-logos', 'editor-profiles') );

CREATE POLICY "Authenticated users can update"
ON storage.objects FOR UPDATE
USING ( bucket_id IN ('post-thumbnails', 'post-content-images', 'partner-logos', 'editor-profiles') );

CREATE POLICY "Authenticated users can delete"
ON storage.objects FOR DELETE
USING ( bucket_id IN ('post-thumbnails', 'post-content-images', 'partner-logos', 'editor-profiles') );
```

## Verification

After setup, verify that:
1. All 4 buckets are created
2. Each bucket is marked as **Public**
3. You can upload test images through the Supabase dashboard
4. Uploaded images are accessible via their public URLs

## Troubleshooting

If uploads fail:
- Check that buckets are set to **Public**
- Verify your `VITE_SUPABASE_ANON_KEY` has proper permissions
- Check file size limits
- Ensure file types are allowed (image/*)

