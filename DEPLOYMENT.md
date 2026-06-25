# Zoltraak - Deployment Guide

## Production Deployment Checklist

Before deploying to production, ensure you have:
- [ ] Production MySQL database set up
- [ ] Vercel account with Blob storage enabled
- [ ] GitHub repository connected
- [ ] All environment variables configured
- [ ] HTTPS certificate (automatic with Vercel)
- [ ] Domain name purchased and configured

---

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Zoltraak v1.0"
git branch -M main
git remote add origin https://github.com/your-username/zoltraak.git
git push -u origin main
```

### Step 2: Import to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Select your GitHub repository
4. Configure project:
   - Framework: Next.js
   - Root Directory: ./
   - Build Command: `pnpm build`
   - Start Command: `pnpm start`

### Step 3: Set Environment Variables
In Vercel Project Settings → Environment Variables, add:
```
DATABASE_URL=mysql://user:password@hostname:port/database
BLOB_READ_WRITE_TOKEN=your_vercel_blob_token
JWT_SECRET=your_production_secret_key
NODE_ENV=production
```

### Step 4: Configure Database
1. Set up MySQL database:
   - [PlanetScale](https://planetscale.com) - Free tier available
   - [AWS RDS](https://aws.amazon.com/rds)
   - [DigitalOcean](https://www.digitalocean.com/products/managed-databases/)
   - [Heroku Postgres](https://www.heroku.com/postgres)

2. Update `DATABASE_URL` with production database URL

3. Run migrations:
   ```bash
   # From your local machine connected to production DB
   DATABASE_URL=mysql://... pnpm prisma migrate deploy
   ```

### Step 5: Deploy
Click "Deploy" button in Vercel dashboard

Your app is now live at `your-app.vercel.app`

### Step 6: Configure Custom Domain (Optional)
1. In Vercel Project Settings → Domains
2. Add your custom domain
3. Update DNS records according to Vercel instructions

---

## Option 2: Deploy to AWS (EC2)

### Prerequisites
- AWS account
- EC2 instance (t3.medium or larger)
- Ubuntu 22.04 LTS

### Step 1: SSH into Instance
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

### Step 2: Install Dependencies
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install pnpm
npm install -g pnpm

# Install PM2 (process manager)
npm install -g pm2

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install certbot (SSL)
sudo apt install -y certbot python3-certbot-nginx
```

### Step 3: Clone Repository
```bash
cd /var/www
git clone https://github.com/your-username/zoltraak.git
cd zoltraak
```

### Step 4: Install Node Dependencies
```bash
pnpm install
```

### Step 5: Configure Environment
```bash
# Create .env.production.local
cat > .env.production.local << EOF
DATABASE_URL=mysql://user:password@db-host/database
BLOB_READ_WRITE_TOKEN=your_vercel_blob_token
JWT_SECRET=your_production_secret_key
NODE_ENV=production
EOF
```

### Step 6: Set up Database
```bash
# Run migrations
pnpm prisma migrate deploy
```

### Step 7: Build and Start
```bash
# Build Next.js app
pnpm build

# Start with PM2
pm2 start "pnpm start" --name "zoltraak"
pm2 save
pm2 startup
```

### Step 8: Configure Nginx
```bash
# Create Nginx config
sudo cat > /etc/nginx/sites-available/zoltraak << EOF
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/zoltraak /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 9: Set up SSL
```bash
sudo certbot --nginx -d your-domain.com
```

### Step 10: Configure Auto-Renewal
```bash
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

---

## Option 3: Deploy to Docker

### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy files
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Build app
RUN pnpm build

# Expose port
EXPOSE 3000

# Start app
CMD ["pnpm", "start"]
```

### Build and Run
```bash
# Build image
docker build -t zoltraak .

# Run container
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="mysql://..." \
  -e BLOB_READ_WRITE_TOKEN="..." \
  -e JWT_SECRET="..." \
  --name zoltraak \
  zoltraak
```

---

## Production Considerations

### Security
- [ ] Change JWT_SECRET to strong random value
- [ ] Enable HTTPS everywhere
- [ ] Set secure cookie flags
- [ ] Add rate limiting
- [ ] Use environment variables for sensitive data
- [ ] Enable CORS properly
- [ ] Add input validation

### Performance
- [ ] Enable caching headers
- [ ] Configure CDN for static assets
- [ ] Set up database connection pooling
- [ ] Enable gzip compression
- [ ] Monitor performance metrics

### Monitoring & Logging
- [ ] Set up error tracking (Sentry)
- [ ] Enable access logs
- [ ] Monitor database performance
- [ ] Set up alerts for downtime
- [ ] Track user analytics

### Backups
- [ ] Schedule daily database backups
- [ ] Store backups in multiple regions
- [ ] Test backup restoration process
- [ ] Keep backups for 30 days minimum

### Scaling
- [ ] Use database replicas for read scaling
- [ ] Implement caching layer (Redis)
- [ ] Use CDN for video delivery
- [ ] Load balance across multiple instances
- [ ] Monitor resource usage

---

## Maintenance

### Update Dependencies
```bash
pnpm update
pnpm audit fix
```

### Database Maintenance
```bash
# View database
pnpm prisma studio

# Reset (development only)
pnpm prisma db push --force-reset
```

### Monitor Logs
```bash
# Vercel
vercel logs

# AWS EC2 with PM2
pm2 logs zoltraak

# Docker
docker logs zoltraak
```

---

## Troubleshooting

### Database Connection Error
- [ ] Verify DATABASE_URL format
- [ ] Check database server is running
- [ ] Verify network connectivity
- [ ] Check firewall rules

### Upload Failures
- [ ] Verify BLOB_READ_WRITE_TOKEN is valid
- [ ] Check Vercel Blob status
- [ ] Verify storage quota
- [ ] Check file permissions

### Performance Issues
- [ ] Check database query performance
- [ ] Monitor CPU/memory usage
- [ ] Enable database indexes
- [ ] Implement caching

### Authentication Issues
- [ ] Verify JWT_SECRET is set
- [ ] Check cookie settings
- [ ] Verify database schema
- [ ] Check session storage

---

## Rollback Process

If issues occur after deployment:

### Vercel
1. Go to Vercel Dashboard
2. Select deployment to rollback to
3. Click "Promote to Production"

### AWS/Docker
```bash
# Stop current deployment
pm2 stop zoltraak
# or
docker stop zoltraak

# Switch to previous version
git checkout previous-commit
pnpm build
pm2 restart zoltraak
# or
docker run -d ...
```

---

## Cost Estimation

### Vercel (Recommended)
- Pro Plan: $20/month
- Blob Storage: $0.50/GB stored + $0.01/GB transferred

### AWS EC2
- t3.medium: $30/month
- RDS MySQL: $50-100/month

### PlanetScale
- Free tier: Up to 5GB
- Pro: $39/month

---

## Support & Resources

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Prisma Docs: https://www.prisma.io/docs
- MySQL Docs: https://dev.mysql.com/doc

---

## Production Checklist

Before going live:
- [ ] Database migrations run successfully
- [ ] All environment variables set
- [ ] HTTPS enabled
- [ ] Error tracking configured
- [ ] Backups configured
- [ ] Monitoring alerts set up
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] CORS properly configured
- [ ] Admin user created
- [ ] Tested login flow
- [ ] Tested video upload
- [ ] Tested video playback

---

Last Updated: 2026-06-25
