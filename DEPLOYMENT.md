# Deployment Guide

This guide provides step-by-step instructions for deploying the Social Media Content Analyzer to various platforms.

## Prerequisites

- Node.js 18+ installed
- Git repository (for automatic deployments)
- Built application (`npm run build`)

## Vercel Deployment

### Option 1: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub Integration
1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

### Environment Variables
No environment variables needed for this application.

---

## Netlify Deployment

### Option 1: Netlify CLI
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod

# When prompted:
# - Build command: npm run build
# - Publish directory: dist
```

### Option 2: Drag and Drop
1. Build the application: `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag and drop the `dist` folder
4. Your site is live!

### Option 3: GitHub Integration
1. Push your code to GitHub
2. Go to https://app.netlify.com
3. Click "Add new site" > "Import an existing project"
4. Connect to GitHub and select your repository
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

## GitHub Pages

### Setup
1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

2. Build and deploy:
```bash
npm run build

# Option A: Using gh-pages package
npm install -D gh-pages
npx gh-pages -d dist

# Option B: Manual deployment
cd dist
git init
git add -A
git commit -m "Deploy"
git push -f git@github.com:username/repo.git main:gh-pages
```

3. Enable GitHub Pages:
   - Go to repository Settings > Pages
   - Source: gh-pages branch
   - Click Save

---

## Render

### Static Site Deployment
1. Go to https://render.com
2. Click "New" > "Static Site"
3. Connect your repository
4. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
5. Click "Create Static Site"

---

## Railway

While Railway is primarily for backend applications, you can deploy static sites:

1. Go to https://railway.app
2. Click "New Project" > "Deploy from GitHub repo"
3. Select your repository
4. Add a `Procfile`:
```
web: npx serve dist -s -l $PORT
```
5. Add build command in railway.toml:
```toml
[build]
builder = "NIXPACKS"

[deploy]
startCommand = "npx serve dist -s -l $PORT"
```

---

## Custom Server (VPS/Cloud)

### Using Nginx
1. Build the application:
```bash
npm run build
```

2. Copy `dist` folder to your server:
```bash
scp -r dist/* user@server:/var/www/html/
```

3. Nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

4. Restart Nginx:
```bash
sudo systemctl restart nginx
```

---

## Docker Deployment

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:
```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

Build and run:
```bash
docker build -t content-analyzer .
docker run -p 80:80 content-analyzer
```

---

## Performance Optimization

### Before Deployment
1. Run build optimization:
```bash
npm run build
```

2. Check bundle size:
```bash
npx vite-bundle-visualizer
```

3. Enable compression in production (handled automatically by most platforms)

### After Deployment
1. Enable CDN caching
2. Configure HTTP/2
3. Enable Brotli compression
4. Set proper cache headers

---

## Troubleshooting

### Large Bundle Size
The bundle is ~11MB due to Tesseract.js and NLP libraries. This is normal for OCR applications.

### Build Warnings
The Node.js module warnings (fs, path, etc.) are expected. These modules are from NLP libraries but aren't used in browser mode.

### OCR Not Working
Ensure Tesseract.js worker files are accessible. They're included automatically in the build.

### PDF Parsing Errors
Make sure PDF.js worker is loaded correctly. The CDN URL is configured in `pdfExtractor.ts`.

---

## Post-Deployment Checklist

- [ ] Test file upload functionality
- [ ] Test PDF extraction
- [ ] Test image OCR
- [ ] Test all analysis features
- [ ] Test download functionality
- [ ] Test on mobile devices
- [ ] Check page load performance
- [ ] Verify HTTPS is enabled
- [ ] Set up monitoring/analytics (optional)

---

## Support

For deployment issues, please check:
1. Build logs on your deployment platform
2. Browser console for client-side errors
3. GitHub Issues for known problems
