# Coinity Admin Dashboard

A modern, feature-rich admin dashboard for managing the Coinity blog platform. Built with React, TypeScript, TailwindCSS, and Supabase.

## 🚀 Features

### Authentication
- Simple ID/Password authentication using environment variables
- Session persistence with Zustand
- Protected routes with automatic redirects

### Dashboard Overview
- Real-time statistics (total posts, published, drafts, views)
- Recent posts quick access
- Clean, modern UI with responsive design

### Content Management
- **Create & Edit Posts**: Full-featured TipTap editor with rich text formatting
- **Media Support**: Image insertion, YouTube video embedding
- **Categories & Tags**: Multi-category selection (1-2 categories), custom tags
- **Post Metadata**: Title, slug, excerpt, thumbnail, author, editor assignment
- **Status Management**: Draft/Published status control
- **Advanced Filtering**: Search by title/author, filter by status/category
- **Multiple Sorting**: Sort by date, title, or views (ascending/descending)

### Ad Management
- Manage advertisements across all pages (homepage, category, post, tag)
- Configure ad position, size, and links
- Active/inactive status control
- Preview ads before publishing
- Partner carousel management
- Add/edit/delete partners with logo and website links
- Display order customization

### Featured Posts Management
- Configure featured posts for specific sections:
  - Homepage Hero Section (9 posts)
  - Homepage Popular Section (10 posts)
  - Category Hero Sections (5 posts per category)
- Visual post selection with thumbnails
- Exact post count enforcement
- Order tracking for selected posts

### Editor Management
- Add/edit/delete editorial team members
- Profile images and bios
- Editor assignment to posts
- Clean profile card layout

## 📦 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Zustand** - State management
- **TipTap** - Rich text editor
- **Supabase** - Database & backend
- **React Router** - Routing
- **Lucide React** - Icons

## 🛠️ Setup

### Prerequisites
- Node.js 18+ and npm
- Supabase account and project

### Environment Variables

Create a `.env` file in the `admin` folder with the following variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Admin Credentials
VITE_ADMIN_ID=admin
VITE_ADMIN_PASSWORD=your_secure_password
```

### Installation

```bash
# Navigate to admin folder
cd admin

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

The admin dashboard will be available at `http://localhost:5174`

## 📊 Database Schema

The admin dashboard uses the following Supabase tables:

- **posts** - Blog posts with content, metadata, and relationships
- **editors** - Editorial team members
- **ads** - Advertisement configurations
- **partners** - Partner carousel items
- **featured_posts_config** - Featured post configurations for different sections

All tables have been created with proper indexes, RLS policies, and relationships.

## 🎨 Design Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional interface with smooth transitions
- **UX-Focused**: Intuitive navigation and user-friendly workflows
- **Color Scheme**: Primary blue (#5F80FF) with thoughtful accent colors
- **Typography**: Mulish font family for consistent branding

## 🔐 Security

- Simple authentication without external dependencies
- Environment-based credential management
- Row Level Security (RLS) enabled on Supabase tables
- Protected routes with automatic redirects
- Session management with local storage

## 📝 Usage

### Creating a New Post

1. Navigate to **Content Management**
2. Click **Add New Article**
3. Fill in the title (slug auto-generates)
4. Add excerpt and thumbnail
5. Select 1-2 categories
6. Add tags (optional)
7. Assign an editor (optional)
8. Write content using the TipTap editor
9. Set status (Draft/Published)
10. Click **Create Article**

### Managing Featured Posts

1. Navigate to **Featured Posts**
2. Select a section from the left sidebar
3. Click posts to select/deselect
4. Ensure exact post count is met
5. Click **Save Selection**

### Managing Ads & Partners

1. Navigate to **Ad Management**
2. For Ads: Click **Add New Ad**, fill in details
3. For Partners: Scroll to Partner Carousel section
4. Add/edit/delete as needed

### Managing Editors

1. Navigate to **Editor Management**
2. Click **Add Editor**
3. Enter name, optional profile image, and bio
4. Click **Save Editor**

## 🔗 Integration with Backend

The admin dashboard is designed to work seamlessly with the backend server. It:
- Uses Supabase directly for data operations
- Follows the same schema as the main website
- Shares the same Supabase project and credentials
- Is ready for backend API integration when needed

## 🚧 Future Enhancements

When building the backend (`/server`):
- Image upload to Supabase Storage
- Bulk operations for posts
- Analytics and reporting
- User activity logs
- Advanced search and filtering
- Export/import functionality

## 📄 License

This project is part of the Coinity blog platform.

## 🤝 Contributing

This is an internal project for Coinity blog management.


