import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminHashedPassword = await bcrypt.hash('AdminPassword123', 10);
  const adminUser = await prisma.user.findUnique({
    where: { email: 'admin@zoltraak.com' },
  });

  if (!adminUser) {
    await prisma.user.create({
      data: {
        email: 'admin@zoltraak.com',
        username: 'admin',
        passwordHash: adminHashedPassword,
        role: 'ADMIN',
        isVerified: true,
        bio: 'Zoltraak Administrator',
      },
    });
    console.log('Created admin user');
  }

  // Create regular user
  const regularHashedPassword = await bcrypt.hash('UserPassword123', 10);
  const regularUser = await prisma.user.findUnique({
    where: { email: 'user@example.com' },
  });

  if (!regularUser) {
    await prisma.user.create({
      data: {
        email: 'user@example.com',
        username: 'demouser',
        passwordHash: regularHashedPassword,
        role: 'USER',
        isVerified: true,
        bio: 'Demo user for testing',
      },
    });
    console.log('Created demo user');
  }

  // Create categories
  const categories = [
    { name: 'Technology', description: 'Tech news and tutorials', icon: '💻', color: '#3B82F6' },
    { name: 'Gaming', description: 'Gaming content', icon: '🎮', color: '#EC4899' },
    { name: 'Music', description: 'Music and audio', icon: '🎵', color: '#F59E0B' },
    { name: 'Sports', description: 'Sports and fitness', icon: '⚽', color: '#10B981' },
    { name: 'Education', description: 'Learning and education', icon: '📚', color: '#8B5CF6' },
    { name: 'Entertainment', description: 'Entertainment content', icon: '🎬', color: '#EF4444' },
    { name: 'Travel', description: 'Travel vlogging', icon: '✈️', color: '#06B6D4' },
    { name: 'Food', description: 'Cooking and food', icon: '🍕', color: '#F97316' },
  ];

  for (const cat of categories) {
    const existing = await prisma.category.findUnique({
      where: { name: cat.name },
    });

    if (!existing) {
      await prisma.category.create({
        data: cat,
      });
      console.log(`Created category: ${cat.name}`);
    }
  }

  // Create default tags
  const tags = [
    'Tutorial', 'Trending', 'Funny', 'Emotional', 'Educational',
    'DIY', 'Vlog', 'Gaming', 'Music', 'Dance', 'Comedy', 'Drama',
  ];

  for (const tagName of tags) {
    const existing = await prisma.tag.findUnique({
      where: { name: tagName },
    });

    if (!existing) {
      await prisma.tag.create({
        data: { name: tagName },
      });
      console.log(`Created tag: ${tagName}`);
    }
  }

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
