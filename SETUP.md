# Zoltraak - Setup Guide

## Phase 1: Foundation (Completed)

### What's Been Built
- ✅ Prisma database schema with 10 core models
- ✅ JWT-based authentication (register, login, logout)
- ✅ Secure HTTP-only cookie management
- ✅ Home feed page with category browsing
- ✅ Authentication pages (login, register)
- ✅ Navbar with user detection
- ✅ API routes for auth and basic video fetching

### Database Setup

#### Prerequisites
1. **Install XAMPP** - [Download](https://www.apachefriends.org/download.html)
2. **Start MySQL** - Open XAMPP Control Panel and click "Start" for MySQL
3. **Create Database** - Run this in phpMyAdmin:
```sql
CREATE DATABASE zoltraak CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Configure Environment
1. Open `.env.local` in project root
2. Update `DATABASE_URL` (default: `mysql://root:@localhost:3306/zoltraak`)
3. Update `JWT_SECRET` to a random string
4. Get `BLOB_READ_WRITE_TOKEN` from [Vercel dashboard](https://vercel.com)

#### Run Migrations
```bash
# Generate Prisma client
pnpm prisma generate

# Run migrations
pnpm prisma migrate deploy

# Or create and apply new migration
pnpm prisma migrate dev --name init
```

### Running the App
```bash
pnpm dev
```
Visit `http://localhost:3000`

### Testing Authentication
1. **Register**: Go to `/auth/register`
2. **Login**: Go to `/auth/login`
3. **Check user data**: Visit `/api/auth/me` (requires authentication)

---

## Phase 2: Video Core (Next)

### Features to Build
- Video upload to Vercel Blob
- Video player component
- Video detail page
- View counter
- Category pages
- Video metadata management

### Key Files to Create
- `app/api/videos/upload/route.ts` - Video upload handler
- `app/video/[id]/page.tsx` - Video player page
- `components/video/video-player.tsx` - Video player component
- `components/video/video-card.tsx` - Video thumbnail card
- `components/video/video-controls.tsx` - Play controls

---

## Important Notes

### Security Checklist
- ✅ Passwords hashed with bcryptjs (10 rounds)
- ✅ JWT stored in HTTP-only, secure cookies
- ✅ CORS and CSRF protection via Next.js
- ✅ Input validation with Zod
- ⚠️ TODO: Rate limiting on auth endpoints
- ⚠️ TODO: SQL injection prevention (Prisma prevents this)

### Database Models
- **users**: User accounts and profiles
- **videos**: Video metadata
- **video_likes**: Like relationships
- **video_comments**: Comments with nested replies
- **comment_likes**: Comment likes
- **follows**: User follow relationships
- **playlists**: User playlists
- **playlist_videos**: Videos in playlists
- **notifications**: User notifications
- **admin_settings**: Platform configuration

### API Response Format
All endpoints return:
```json
{
  "success": boolean,
  "data": object | array,
  "error": string (if success: false)
}
```

### Environment Variables
- `DATABASE_URL` - MySQL connection string
- `BLOB_READ_WRITE_TOKEN` - Vercel Blob token
- `JWT_SECRET` - JWT signing key
- `NODE_ENV` - development | production

---

## Troubleshooting

### MySQL Connection Failed
- Make sure XAMPP MySQL is running
- Check DATABASE_URL matches your setup
- Verify database `zoltraak` exists

### Prisma Errors
```bash
# Reset database
pnpm prisma db push --force-reset

# View database
pnpm prisma studio
```

### Port Already in Use
```bash
# Use different port
pnpm dev -- -p 3001
```

---

## Next Steps
1. Complete database setup with XAMPP
2. Configure environment variables
3. Run migrations
4. Test authentication flow
5. Begin Phase 2: Video upload and player
