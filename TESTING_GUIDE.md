# 🧪 Testing Guide - Post Creation Flow

## ✅ What Was Fixed

### Database
1. ✅ Added `tags` column to posts table (TEXT[])
2. ✅ Made `editor_id` required (NOT NULL)
3. ✅ Made `status` required (NOT NULL, default: 'draft')
4. ✅ Set up proper indexes for performance
5. ✅ Configured RLS policies for all CRUD operations

### Admin Dashboard
1. ✅ Enhanced validation before post creation
2. ✅ Added better error messages
3. ✅ Ensured `published_at` is set on creation
4. ✅ All blocks are properly serialized to JSON

### Website (Client)
1. ✅ Enhanced BlockRenderer with error handling
2. ✅ Proper parsing of block JSON
3. ✅ Safe rendering of all block types
4. ✅ Only published posts are shown

---

## 🎯 How to Test Post Creation

### Step 1: Start Both Applications

**Admin Dashboard:**
```bash
cd C:\Users\kocve\Documents\GitHub\coinity-blog\admin
npm run dev
# Opens at http://localhost:5174
```

**Website (Client):**
```bash
cd C:\Users\kocve\Documents\GitHub\coinity-blog\client
npm run dev
# Opens at http://localhost:5173
```

---

### Step 2: Log into Admin Dashboard

1. Navigate to: `http://localhost:5174`
2. Enter your admin credentials from `.env`:
   - ID: `VITE_ADMIN_ID`
   - Password: `VITE_ADMIN_PASSWORD`

---

### Step 3: Create a New Post

1. Click **"New Article"** button
2. Fill in the form:

**Basic Info:**
- ✏️ **Title**: "Test Post - My First Article"
- 🔗 **Slug**: Auto-filled (or customize)
- 📝 **Excerpt**: "This is a test article to verify everything works!"

**Thumbnail:**
- 📷 Click upload area
- Select an image from your device
- Wait for upload to complete

**Content Blocks:**

**Add Paragraph Block:**
- Click **"Paragraph"** button
- Type some text
- Try formatting (Bold, Italic, Headings)
- Test alignment buttons

**Add Image Block:**
- Click **"Image"** button
- Upload 1-3 images
- Preview should appear

**Add YouTube Block:**
- Click **"YouTube"** button
- Paste a YouTube URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Preview should appear

**Try Drag & Drop:**
- Hover over a block
- Grab the handle (⋮⋮) on the left
- Drag to reorder blocks

**Categories & Tags:**
- ✅ Select 1-2 categories (e.g., "Crypto", "Finance")
- 🏷️ Add tags: Type "test" and press Enter, type "blog" and press Enter

**Editor:**
- 👤 Select an editor from dropdown

**Publish Settings:**
- 📌 Status: "Published" (or "Draft" to test filtering)

3. Click **"Create Article"** button
4. Should see: "Post created successfully!"
5. Redirected to Content Management

---

### Step 4: Verify in Content Management

1. Navigate to **"Content Management"** page
2. Your post should appear at the top (sorted by newest)
3. Check:
   - ✅ Title displays correctly
   - ✅ Category badge shows
   - ✅ Editor name appears
   - ✅ Status toggle works (try changing draft ↔ published)
   - ✅ Edit button works
   - ✅ Delete button works

---

### Step 5: Verify on Website

1. Open `http://localhost:5173` (website)
2. Check **Homepage:**
   - Does your post appear in the recent posts section?
   - Click on the post card

3. Check **Post Detail Page:**
   - ✅ Title displays
   - ✅ Thumbnail shows
   - ✅ Editor name and profile appear
   - ✅ **Paragraph blocks render** with proper styling
   - ✅ **Image blocks show** as gallery (with slider if multiple)
   - ✅ **YouTube video embeds** properly
   - ✅ Category and tags display
   - ✅ Related posts appear at bottom

4. Check **Category Page:**
   - Navigate to the category you selected
   - Your post should appear there

5. Check **Search:**
   - Search for your post title
   - Should appear in results

---

### Step 6: Test Draft Posts (Important!)

1. Go back to Admin Dashboard
2. Edit your post
3. Change status to **"Draft"**
4. Save

5. Refresh the website
6. **The post should NOT appear** on:
   - ❌ Homepage
   - ❌ Category pages
   - ❌ Search results
   - ❌ Direct URL access (should show 404 or not found)

7. Go back to Admin Dashboard
8. The post **SHOULD still appear** in Content Management
9. Change status back to **"Published"**
10. Refresh website - post appears again ✅

---

### Step 7: Test Update Flow

1. In Admin Dashboard, click **"Edit"** on your post
2. All fields should be pre-filled with existing data
3. Make changes:
   - Change title
   - Add another paragraph block
   - Upload a new image
   - Modify existing content
4. Click **"Update Article"**
5. Check on website - changes should reflect immediately

---

### Step 8: Test Delete Flow

1. In Content Management, click **trash icon** 
2. Confirm deletion
3. Post should disappear from list
4. Refresh website - post no longer appears anywhere

---

## 🐛 Common Issues & Solutions

### Issue: "Failed to save post" error

**Possible Causes:**
- Missing required fields
- Supabase connection issue
- RLS policy blocking

**Debug:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error message
4. Check Network tab for failed requests

**Fix:**
- Ensure all required fields are filled
- Check your `.env` has correct Supabase credentials
- Verify buckets exist in Supabase

---

### Issue: Post not appearing on website

**Check:**
1. ✅ Is status "Published"? (Not "Draft")
2. ✅ Did you refresh the page?
3. ✅ Check browser console for errors
4. ✅ Verify in Admin that post exists

**Fix:**
- Change status to "Published" in Admin
- Clear browser cache
- Check Supabase for the post record

---

### Issue: Images not uploading

**Check:**
1. ✅ Do the buckets exist in Supabase?
2. ✅ Are buckets public?
3. ✅ Is file size under limit (5MB)?
4. ✅ Is file type allowed (jpg, png, gif, webp)?

**Fix:**
- Run the bucket creation SQL commands
- Check Supabase storage settings
- Try a smaller image
- Check file extension

---

### Issue: Blocks not rendering on website

**Check:**
1. ✅ Open browser DevTools Console
2. ✅ Look for JSON parsing errors
3. ✅ Check Network tab - is post data loaded?

**Debug:**
```javascript
// In browser console on post page:
console.log(post.content); // Should be JSON string
const blocks = JSON.parse(post.content); // Should be array
console.log(blocks); // Check block structure
```

**Fix:**
- Ensure content is valid JSON
- Recreate the post in Admin
- Check BlockRenderer component

---

## ✅ Success Checklist

After testing, you should be able to:

- ✅ Log into Admin Dashboard
- ✅ Create a new post with all block types
- ✅ Upload images to thumbnails and content
- ✅ Reorder blocks with drag & drop
- ✅ Select categories, tags, editor
- ✅ Toggle status (draft/published)
- ✅ See post on website when published
- ✅ NOT see post on website when draft
- ✅ Paragraph blocks render with HTML formatting
- ✅ Image galleries work with slider
- ✅ YouTube videos embed properly
- ✅ Edit existing posts
- ✅ Delete posts
- ✅ Sort and filter in Content Management

---

## 🎊 Everything Working?

**Congratulations!** Your Coinity Blog is **production-ready**! 🚀

Next steps:
1. Create real content
2. Add more editors
3. Set up partners carousel
4. Configure ads
5. Manage featured posts
6. Deploy to production!

For deployment guidance, see: `PRODUCTION_READY_GUIDE.md`

