# 🚀 Quick Start Guide - Coinity Admin Dashboard

## ⚡ Get Started in 3 Minutes

### Step 1: Environment Setup (30 seconds)

Make sure your `.env` file in the `/admin` folder has these variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_ADMIN_ID=admin
VITE_ADMIN_PASSWORD=your_password
```

### Step 2: Start the Dashboard (10 seconds)

```bash
cd admin
npm run dev
```

### Step 3: Login (10 seconds)

1. Open `http://localhost:5174`
2. Login with your credentials from `.env`
3. You're in! 🎉

---

## 📱 Main Features Overview

### 🏠 Dashboard
**Access:** First page after login  
**Purpose:** View stats and recent posts  
**Actions:**
- See total posts, published count, drafts, total views
- Quick access to recent posts

### 📝 Content Management
**Access:** Click "Content Management" in sidebar  
**Purpose:** Manage all blog posts  
**Actions:**
- Search posts by title/author
- Filter by status (published/draft) or category
- Sort by date, title, or views
- Edit or delete posts
- Create new posts

### ✏️ Create/Edit Post
**Access:** Click "Add New Article" or "Edit" on any post  
**Purpose:** Write and publish articles  
**Actions:**
- Write title (slug auto-generates)
- Add excerpt and thumbnail URL
- Select 1-2 categories
- Add tags
- Use rich text editor with:
  - Text formatting (bold, italic, etc.)
  - Headings, lists, quotes
  - Insert images (paste URL)
  - Embed YouTube videos (paste URL)
  - Add links
- Assign editor
- Set status (draft/published)

### 🎯 Featured Posts
**Access:** Click "Featured Posts" in sidebar  
**Purpose:** Choose which posts appear in hero sections  
**Actions:**
- Select section (Homepage Hero, Popular, Category Heroes)
- Click posts to select/deselect
- Must select exact number required
- Save selection

### 📺 Ad Management
**Access:** Click "Ad Management" in sidebar  
**Purpose:** Manage ads and partner carousel  
**Actions:**
- Add/edit/delete ads for different pages
- Configure ad position, image, link
- Add/edit/delete partners
- Set display order for partners

### 👥 Editor Management
**Access:** Click "Editor Management" in sidebar  
**Purpose:** Manage editorial team  
**Actions:**
- Add new editors
- Upload profile images
- Edit bios
- Delete editors

---

## 💡 Pro Tips

### Creating Your First Post
1. Go to **Content Management** → **Add New Article**
2. Fill in **Title** (e.g., "Bitcoin Surges Past $50K")
3. Add **Excerpt** (short description)
4. Paste **Thumbnail URL** (any image URL)
5. Select **Category** (e.g., Crypto)
6. Use the **TipTap Editor** to write content:
   - Click **image icon** to add images
   - Click **YouTube icon** to embed videos
   - Use formatting buttons for styling
7. Set **Status** to "Published"
8. Click **Create Article**

### Setting Up Homepage Hero
1. Go to **Featured Posts**
2. Select "Homepage Hero Section" (needs 9 posts)
3. Click on 9 posts you want featured
4. Click **Save Selection**
5. Your homepage hero is now configured!

### Managing Partners
1. Go to **Ad Management**
2. Scroll to "Partner Carousel" section
3. Click **Add Partner**
4. Enter name, logo URL, website URL
5. Click **Save Partner**

---

## 🎨 Editor Tips

### TipTap Rich Text Editor

**Adding Images:**
1. Click the image icon in toolbar
2. Paste image URL
3. Press Enter
4. Image appears in content

**Embedding YouTube:**
1. Click YouTube icon in toolbar
2. Paste YouTube video URL
3. Press Enter
4. Video embeds automatically

**Formatting Text:**
- **Bold:** Select text, click B
- **Italic:** Select text, click I
- **Headings:** Click H1, H2, or H3 buttons
- **Lists:** Click bullet or numbered list buttons
- **Alignment:** Click alignment buttons

---

## 🐛 Troubleshooting

### Can't Login
- Check `.env` file has correct credentials
- Make sure VITE_ADMIN_ID and VITE_ADMIN_PASSWORD match your input

### Can't See Posts
- Make sure Supabase credentials are correct in `.env`
- Check browser console for errors

### Editor Not Working
- Refresh the page
- Clear browser cache
- Check console for errors

### Images Not Showing
- Ensure image URLs are valid and publicly accessible
- Test URL in browser first

---

## 🔗 Useful Links

- **Supabase Dashboard:** https://app.supabase.com
- **Admin Dashboard:** http://localhost:5174
- **Main Website:** http://localhost:5173 (when running)

---

## 📞 Need Help?

Check the full documentation:
- `README.md` - Complete documentation
- `ADMIN_DASHBOARD_SUMMARY.md` - Build summary and technical details

---

## ✅ Daily Checklist

Morning routine for managing your blog:

- [ ] Start admin dashboard: `npm run dev`
- [ ] Check new posts in Content Management
- [ ] Review and publish drafts
- [ ] Update featured posts if needed
- [ ] Check ad performance (future feature)
- [ ] Create new content

---

**You're all set! Start creating amazing content for Coinity! 🚀**


