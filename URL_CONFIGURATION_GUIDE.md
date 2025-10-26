# URL Configuration Guide

## Overview
All URLs in the Coinity project now use environment variables from `.env` files, making deployment configuration simple and flexible.

---

## Environment Variables Setup

### Client (Website)

**File**: `client/.env`

```env
# Base URL Configuration
# For local development
VITE_BASE_URL=http://localhost:5173

# For production (update this when deploying)
# VITE_BASE_URL=https://coinity.co
```

### Admin (Dashboard)

**File**: `admin/.env`

```env
# Base URL Configuration
# For local development
VITE_BASE_URL=http://localhost:5174

# For production (update this when deploying)
# VITE_BASE_URL=https://admin.coinity.co
```

---

## What Was Updated

### Client Side (`client/src`)

#### TypeScript Types
**File**: `client/src/vite-env.d.ts`
- ✅ Added `VITE_BASE_URL: string` to `ImportMetaEnv` interface

#### Components Updated
**File**: `client/src/components/SEO.tsx`
- ✅ Added `const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5173'`
- ✅ Uses `BASE_URL` as default for `url` prop

#### Pages Updated
All pages now use dynamic URLs from environment variable:

1. **`pages/Home.tsx`**
   - Changed: `url="https://coinity.com/"`
   - To: `url={import.meta.env.VITE_BASE_URL}`

2. **`pages/About.tsx`**
   - Changed: `url="https://coinity.com/about"`
   - To: `url={\`${import.meta.env.VITE_BASE_URL}/about\`}`

3. **`pages/Category.tsx`**
   - Changed: `url={\`https://coinity.com/category/${category}\`}`
   - To: `url={\`${import.meta.env.VITE_BASE_URL}/category/${category}\`}`

4. **`pages/PostDetail.tsx`**
   - Changed: `url={\`https://coinity.com/post/${post.slug}\`}`
   - To: `url={\`${import.meta.env.VITE_BASE_URL}/post/${post.slug}\`}`

5. **`pages/Search.tsx`**
   - Changed: `url="https://coinity.com/search"`
   - To: `url={\`${import.meta.env.VITE_BASE_URL}/search\`}`

6. **`pages/NotFound.tsx`**
   - Changed: `url="https://coinity.com/404"`
   - To: `url={\`${import.meta.env.VITE_BASE_URL}/404\`}`

7. **`pages/Tag.tsx`**
   - Changed: `url={\`https://coinity.com/tag/${tag}\`}`
   - To: `url={\`${import.meta.env.VITE_BASE_URL}/tag/${tag}\`}`

### Admin Side (`admin/src`)

#### TypeScript Types
**File**: `admin/src/vite-env.d.ts`
- ✅ Added `VITE_BASE_URL: string` to `ImportMetaEnv` interface

**Note**: Admin currently doesn't have hardcoded URLs, but the type is added for future use.

---

## Verification

### Check for Hardcoded URLs

All hardcoded URLs have been removed. Verification:

```bash
# Search for hardcoded coinity URLs (should return nothing)
grep -r "coinity.com" client/src
grep -r "coinity.co" client/src
```

**Result**: ✅ No hardcoded URLs found

---

## Usage Examples

### Local Development

**Current Setup (Localhost)**:
```env
# client/.env
VITE_BASE_URL=http://localhost:5173

# admin/.env
VITE_BASE_URL=http://localhost:5174
```

**What Happens**:
- Homepage SEO: `<meta property="og:url" content="http://localhost:5173" />`
- Post Detail: `<meta property="og:url" content="http://localhost:5173/post/my-article" />`
- All Open Graph and canonical URLs use localhost

### Production Deployment

**For Production (Update these values)**:
```env
# client/.env
VITE_BASE_URL=https://coinity.co

# admin/.env
VITE_BASE_URL=https://admin.coinity.co
```

**What Happens**:
- Homepage SEO: `<meta property="og:url" content="https://coinity.co" />`
- Post Detail: `<meta property="og:url" content="https://coinity.co/post/my-article" />`
- All URLs automatically use production domain

---

## Deployment Checklist

### Before Deploying to Production

1. **Update Client `.env`**:
   ```env
   VITE_BASE_URL=https://coinity.co
   ```

2. **Update Admin `.env`**:
   ```env
   VITE_BASE_URL=https://admin.coinity.co
   ```

3. **Rebuild Both Projects**:
   ```bash
   # Client
   cd client
   npm run build
   
   # Admin
   cd admin
   npm run build
   ```

4. **Verify Build Output**:
   - Check that environment variables are properly embedded in build
   - Test SEO meta tags have correct URLs
   - Verify Open Graph tags
   - Check canonical URLs

5. **Deploy**:
   - Deploy client build to production server
   - Deploy admin build to admin subdomain/server
   - Verify URLs in live environment

---

## Testing

### Test URL Configuration Locally

1. **Start Development Servers**:
   ```bash
   # Terminal 1 - Client
   cd client
   npm run dev
   
   # Terminal 2 - Admin
   cd admin
   npm run dev
   ```

2. **Verify in Browser**:
   - Open http://localhost:5173
   - Right-click > View Page Source
   - Search for `og:url` meta tags
   - Should see `localhost:5173` in URLs

3. **Test SEO Tags**:
   - Visit any page
   - Inspect `<head>` section
   - Verify all URLs use `VITE_BASE_URL`

### Test Production URLs (Before Deploying)

1. **Temporarily Update `.env`**:
   ```env
   VITE_BASE_URL=https://coinity.co
   ```

2. **Restart Dev Server**:
   ```bash
   npm run dev
   ```

3. **Check URLs**:
   - View page source
   - Verify URLs show `https://coinity.co`

4. **Revert `.env`**:
   ```env
   VITE_BASE_URL=http://localhost:5173
   ```

---

## Benefits

### ✅ Easy Deployment
- Change one variable in `.env`
- No code changes needed
- Rebuild and deploy

### ✅ Environment Flexibility
- Local development uses localhost
- Staging can use staging URLs
- Production uses production URLs

### ✅ SEO Optimized
- Correct canonical URLs
- Proper Open Graph tags
- Valid social media previews

### ✅ Maintenance Friendly
- Single source of truth
- No scattered hardcoded URLs
- Easy to update domain

---

## Environment-Specific Configurations

### Local Development
```env
VITE_BASE_URL=http://localhost:5173
```
**Use for**: Daily development, testing features locally

### Staging Environment
```env
VITE_BASE_URL=https://staging.coinity.co
```
**Use for**: Pre-production testing, client reviews

### Production Environment
```env
VITE_BASE_URL=https://coinity.co
```
**Use for**: Live website

---

## How It Works

### SEO Component Example

**Before**:
```tsx
const SEO = ({ url = 'https://coinity.com/', ... }) => {
  // Hardcoded default URL
}
```

**After**:
```tsx
const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5173';

const SEO = ({ url = BASE_URL, ... }) => {
  // Dynamic URL from environment variable
}
```

### Page Component Example

**Before**:
```tsx
<SEO url="https://coinity.com/about" />
```

**After**:
```tsx
<SEO url={`${import.meta.env.VITE_BASE_URL}/about`} />
```

---

## Troubleshooting

### URLs Still Show Localhost in Production

**Issue**: Production site shows localhost URLs in meta tags

**Solution**:
1. Verify `.env` has correct `VITE_BASE_URL`
2. Rebuild the project: `npm run build`
3. Check build output includes correct URL
4. Clear browser cache
5. Redeploy

### Environment Variable Not Found

**Issue**: `import.meta.env.VITE_BASE_URL` is undefined

**Solution**:
1. Ensure `.env` file exists in project root
2. Variable must start with `VITE_` prefix
3. Restart dev server after changing `.env`
4. Check `vite-env.d.ts` includes the type

### SEO Preview Shows Wrong URL

**Issue**: Social media preview shows incorrect URL

**Solution**:
1. Update `.env` with correct URL
2. Rebuild project
3. Deploy to production
4. Clear social media cache:
   - Facebook: https://developers.facebook.com/tools/debug
   - Twitter: https://cards-dev.twitter.com/validator
   - LinkedIn: https://www.linkedin.com/post-inspector

---

## Additional Notes

### Vite Environment Variables

- Must start with `VITE_` to be exposed to client
- Available via `import.meta.env.VITE_*`
- Embedded at build time (not runtime)
- Changing requires rebuild

### TypeScript Support

Both `client` and `admin` have TypeScript types defined in `vite-env.d.ts`:

```typescript
interface ImportMetaEnv {
  readonly VITE_BASE_URL: string
  // ... other variables
}
```

This provides:
- Autocomplete in IDE
- Type checking
- Better developer experience

---

## Summary

### What Changed:
- ✅ All hardcoded URLs replaced with environment variables
- ✅ TypeScript types added for `VITE_BASE_URL`
- ✅ SEO component uses dynamic base URL
- ✅ All pages use dynamic URLs
- ✅ Both client and admin configured

### What You Need to Do:
1. **For Local Development**: Nothing! Already configured with localhost
2. **For Production**: Update `VITE_BASE_URL` in both `.env` files before deployment

### Benefits:
- 🚀 Easy deployment
- 🔄 Environment flexibility
- 🎯 SEO optimized
- 🛠️ Maintenance friendly

---

**You're all set!** Just update the `VITE_BASE_URL` values in your `.env` files when you deploy to production, and everything will work automatically.

---

**Last Updated**: October 26, 2025

