# IPNotes Setup Guide

## Quick Start (5 minutes)

### 1. Prerequisites
- Node.js 18+ and npm installed
- Git installed
- A code editor (VS Code recommended)

### 2. Clone Repository
\`\`\`bash
git clone https://github.com/ipnotes/ipnotes.git
cd ipnotes
\`\`\`

### 3. Install Dependencies
\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 4. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000 to see the app running!

## Full Setup Instructions

### Step 1: Environment Configuration

Create `.env.local` file in project root:
\`\`\`env
# Story Protocol Configuration
NEXT_PUBLIC_STORY_PROTOCOL_KEY=sk_test_your_key_here

# Development URLs
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_FEATURES=false
\`\`\`

### Step 2: Database Setup (Mock)

The app uses localStorage for demo. For production:

**Option A: Supabase**
\`\`\`bash
# Install Supabase client
npm install @supabase/supabase-js

# Add to .env.local
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
\`\`\`

**Option B: MongoDB**
\`\`\`bash
# Install MongoDB client
npm install mongodb

# Add to .env.local
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ipnotes
\`\`\`

### Step 3: Story Protocol Setup

1. **Get API Key**
   - Visit [Story Protocol Dashboard](https://dashboard.storyprotocol.io)
   - Create new project
   - Copy API key

2. **Add to Environment**
   \`\`\`env
   NEXT_PUBLIC_STORY_PROTOCOL_KEY=your_api_key
   \`\`\`

3. **Test Connection**
   - Navigate to `/register/[assetId]`
   - Try registering content
   - Check browser console for logs

### Step 4: Build for Production

\`\`\`bash
# Build the application
npm run build

# Test production build locally
npm run start
\`\`\`

## Deployment

### Vercel (Recommended)

1. **Connect Repository**
   \`\`\`bash
   npm i -g vercel
   vercel
   \`\`\`

2. **Set Environment Variables**
   - Go to Vercel project settings
   - Add all `.env.local` variables
   - Deploy

3. **Custom Domain**
   - Settings → Domains
   - Add your domain

### Docker

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

Build and run:
\`\`\`bash
docker build -t ipnotes .
docker run -p 3000:3000 ipnotes
\`\`\`

## Testing

### Unit Tests
\`\`\`bash
npm install --save-dev jest @testing-library/react
npm test
\`\`\`

### E2E Tests
\`\`\`bash
npm install --save-dev playwright
npx playwright test
\`\`\`

### Manual Testing Checklist

- [ ] Landing page loads correctly
- [ ] Signup/login flow works
- [ ] Create content with editor
- [ ] Upload PDF/DOC file
- [ ] Register IP asset
- [ ] View dashboard
- [ ] Browse explore page
- [ ] Purchase license
- [ ] Check earnings page
- [ ] Test mobile responsiveness
- [ ] Test dark mode

## Troubleshooting

### Port Already in Use
\`\`\`bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
\`\`\`

### Module Not Found
\`\`\`bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Build Fails
\`\`\`bash
# Check for TypeScript errors
npm run type-check

# Clean build
rm -rf .next
npm run build
\`\`\`

### Environment Variables Not Loading
- Restart development server after changing `.env.local`
- Check for typos in variable names
- Ensure variables are prefixed with `NEXT_PUBLIC_` if used in browser

## Development Workflow

### Starting Development
\`\`\`bash
npm run dev
# Runs on http://localhost:3000
\`\`\`

### Code Generation
\`\`\`bash
# Generate TypeScript types
npm run type-check

# Format code
npm run format

# Lint code
npm run lint
\`\`\`

### Git Workflow
\`\`\`bash
# Create feature branch
git checkout -b feature/your-feature

# Commit changes
git add .
git commit -m "Add your feature"

# Push and create PR
git push origin feature/your-feature
\`\`\`

## Performance Optimization

### Bundle Analysis
\`\`\`bash
# Install analyzer
npm install --save-dev @next/bundle-analyzer

# Analyze
npm run analyze
\`\`\`

### Image Optimization
- Use Next.js Image component
- Keep images under 100KB where possible
- Use WebP format when available

### Code Splitting
- Use dynamic imports for large components
- Split routes appropriately
- Lazy load modals and overlays

## Security Checklist

- [ ] All secrets in `.env.local` (not committed)
- [ ] Input validation on all forms
- [ ] Output encoding for XSS prevention
- [ ] CSRF tokens for state-changing operations
- [ ] Rate limiting on API routes
- [ ] CORS configured properly
- [ ] Dependencies updated (`npm audit fix`)
- [ ] No sensitive data in logs

## Monitoring

### Development
- Check browser DevTools Console
- Use Network tab for API calls
- Profile with Performance tab

### Production
- Set up Vercel Analytics
- Enable Sentry for error tracking
- Monitor Story Protocol integration

## Getting Help

- **Documentation**: See README.md
- **Issues**: Open GitHub issue with details
- **Discord**: Join community for help
- **Email**: support@ipnotes.io

## Next Steps

1. ✅ Setup complete
2. Explore codebase
3. Read through components
4. Build first feature
5. Deploy to production

Happy building!
