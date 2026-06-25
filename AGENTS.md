## Review guidelines

Please review this project as a Next.js App Router, TypeScript, Prisma MySQL, Vercel Blob, Tailwind CSS video sharing platform.

Focus on:
- TypeScript build errors
- Prisma schema and API mismatch
- MySQL compatibility issues
- Authentication and authorization bugs
- Admin route protection
- Upload validation and file security
- Category, Tag, and VideoTag relations
- Broken imports
- Placeholder features marked as "coming soon"
- UI/UX issues that affect core user flow
- Vercel deployment issues
- Missing environment variables
- Unsafe client-side secrets

For this project, pay special attention to:
- decoded.userId vs decoded.id
- Zod error.errors vs error.issues
- Prisma mode: 'insensitive' not supported well with MySQL
- Video category string vs categoryId relation
- Upload form sending categoryId and tags but API reading category