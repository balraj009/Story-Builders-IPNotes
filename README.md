# IPNotes - Protect Your Content On-Chain

A modern web platform for creators to upload, protect, and monetize their written content using Story Protocol IP registration on blockchain.

## Overview

**IPNotes** empowers students, writers, and creators to:
- Upload or write content with a rich text editor
- Register content as IP assets on Story Protocol blockchain
- Define licensing rules and commercial restrictions
- Earn royalties when others purchase licenses
- Browse and discover protected content from the community

## Key Features

### For Creators
- **Rich Text Editor**: Professional editor with formatting, media support, and PDF/DOC upload
- **One-Click IP Registration**: Register content on Story Protocol with automatic license setup
- **Flexible Licensing**: Set commercial use permissions, remix allowance, and royalty percentages
- **Creator Dashboard**: Track views, licenses sold, and earnings in real-time
- **Analytics**: Monitor engagement and licensing performance

### For Consumers
- **Browse Community**: Discover protected content from creators worldwide
- **Advanced Search & Filtering**: Find content by type, creator, rating, and popularity
- **Secure Licensing**: Purchase licenses with blockchain-backed NFTs
- **Content Access**: View and download licensed content with lifetime access

### Security & IP Protection
- **Story Protocol Integration**: All content registered as on-chain IP assets
- **Blockchain Verification**: Immutable proof of ownership and licensing
- **Royalty Tracking**: Transparent, automated royalty distribution
- **License Management**: Verifiable licensing terms and permissions

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern styling with semantic tokens
- **Framer Motion** - Smooth animations and transitions
- **Shadcn/UI** - High-quality component library

### Backend
- **Next.js API Routes** - Serverless backend
- **Story Protocol TypeScript SDK** - IP registration and licensing
- **Mock Database** - LocalStorage for demo (MongoDB in production)
- **Webhooks** - License purchase notifications

### Blockchain
- **Story Protocol** - IP registration and licensing
- **EVM Compatible** - Works with Sepolia, Mainnet, and other chains
- **NFT Licensing** - License tokens for blockchain verification

## Project Structure

\`\`\`
ipnotes/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── login/page.tsx              # Login page
│   ├── signup/page.tsx             # Signup page
│   ├── dashboard/
│   │   ├── page.tsx                # Creator dashboard
│   │   └── earnings/page.tsx       # Earnings & royalties
│   ├── create/page.tsx             # Content creation
│   ├── register/[assetId]/page.tsx # IP registration & licensing
│   ├── explore/page.tsx            # Browse community content
│   ├── content/[contentId]/page.tsx # Content viewer & purchase
│   ├── api/
│   │   ├── webhooks/license-purchased/route.ts
│   │   └── licensing/verify/route.ts
│   ├── globals.css                 # Design tokens & styles
│   └── layout.tsx                  # Root layout
├── components/
│   ├── navbar.tsx                  # Navigation component
│   ├── rich-editor.tsx             # Content editor
│   └── file-uploader.tsx           # File upload component
├── lib/
│   ├── story-protocol.ts           # Story Protocol integration
│   └── licensing.ts                # Licensing & monetization
├── public/                         # Static assets & images
└── package.json                    # Dependencies
\`\`\`

## Getting Started

### Installation

1. **Clone and Install Dependencies**
   \`\`\`bash
   # Clone the repository
   git clone https://github.com/yourusername/ipnotes.git
   cd ipnotes

   # Install dependencies
   npm install
   \`\`\`

2. **Environment Setup**
   Create `.env.local`:
   \`\`\`env
   NEXT_PUBLIC_STORY_PROTOCOL_KEY=your_api_key
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
   \`\`\`

3. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`
   Visit http://localhost:3000

### Deployment

**Deploy to Vercel:**
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

## Core Features Implementation

### 1. Landing Page (Route: `/`)
- Hero section with clear value proposition
- Feature highlights with animations
- Stats showcase
- Call-to-action buttons
- Responsive navigation
- Professional footer

### 2. Authentication (Routes: `/login`, `/signup`)
- Email/password signup
- Social login support (mock)
- Form validation
- Error handling
- Smooth animations
- Redirect to dashboard after login

### 3. Content Creation (Route: `/create`)
- Two modes: Write or Upload
- Rich text editor with formatting tools
- Drag-and-drop file upload
- Support for PDF, DOC, DOCX, TXT
- Word count tracking
- Content type selection

### 4. IP Registration (Route: `/register/[assetId]`)
- License term configuration
- Commercial use toggle
- Remix permission control
- Royalty percentage slider
- Real-time earnings calculation
- Story Protocol integration
- Success confirmation with IP ID

### 5. Creator Dashboard (Routes: `/dashboard`, `/dashboard/earnings`)
- Key metrics (assets, views, licenses, royalties)
- IP assets table with sorting and filtering
- Earnings history and transactions
- Export functionality
- Payout settings management

### 6. Explore Community (Route: `/explore`)
- Advanced search and filtering
- Sort by trending, rating, or newest
- Grid and list view modes
- Asset cards with metadata
- License purchase workflow
- Modal preview

### 7. Content Viewer (Route: `/content/[contentId]`)
- Full content display
- License purchase interface
- Creator information
- Story Protocol verification badge
- License confirmation and NFT token info

## Story Protocol Integration

### IP Registration Flow
\`\`\`typescript
// 1. Generate content hash
const contentHash = generateContentHash(content)

// 2. Register on Story Protocol
const registered = await storyProtocol.registerIP(
  {
    ipName: title,
    description,
    contentHash,
    metadataLink: 'ipfs://...',
    creator: userEmail
  },
  licenseTerms
)

// 3. Receive IP ID
console.log(registered.ipId) // ip_xxx_yyy
\`\`\`

### License Management
\`\`\`typescript
// Create license for registered IP
const license = await licensingManager.purchaseLicense(
  ipId,
  buyerId,
  creatorId,
  licenseFee,
  royaltyPercentage
)

// Verify license validity
const isValid = await licensingManager.verifyLicense(licenseId)
\`\`\`

## API Routes

### License Verification
\`\`\`
POST /api/licensing/verify
Body: { licenseId, contentId }
Response: { valid, permissions, expiresAt }
\`\`\`

### License Purchase Webhook
\`\`\`
POST /api/webhooks/license-purchased
Body: { ipId, buyerId, licenseFee, royaltyPercentage }
\`\`\`

## Design System

### Color Palette
- **Primary**: Blue (#6366f1) - Main actions and highlights
- **Secondary**: Purple (#8b5cf6) - Accents and gradients
- **Accent**: Orange (#f97316) - CTAs and important elements
- **Background**: Light gray (#fafafa) - Page background
- **Foreground**: Dark gray (#1f2937) - Text content

### Typography
- **Sans Serif**: Geist (headings and body)
- **Monospace**: Geist Mono (code and technical text)
- **Line Height**: 1.5-1.6 for readability
- **Font Scale**: Responsive across breakpoints

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Gradient backgrounds, hover effects
- **Inputs**: Focused states with ring effect
- **Badges**: Colored pills for statuses
- **Modals**: Backdrop blur, smooth animations

## Development Guide

### Adding a New Page
1. Create file in `app/[route]/page.tsx`
2. Use layout components for consistency
3. Import UI components from `components/`
4. Add animations with Framer Motion
5. Use Tailwind CSS for styling

### Creating Components
1. Place in `components/` directory
2. Use TypeScript interfaces for props
3. Follow shadcn/ui patterns
4. Include Framer Motion animations
5. Export as named export

### State Management
- Use React hooks (`useState`, `useEffect`)
- Store user data in localStorage for demo
- Use SWR for data fetching (when needed)
- Context API for global state (future)

### Styling Guide
- Use design tokens from `globals.css`
- Prefer Tailwind utility classes
- Avoid inline styles
- Use responsive prefixes (`md:`, `lg:`)
- Test in dark mode

## Future Enhancements

### Phase 2
- Real database integration (Supabase/Neon)
- Actual blockchain transactions
- NFT metadata storage (IPFS)
- Real payment processing (Stripe)
- Email notifications

### Phase 3
- AI-powered plagiarism detection
- Content summarization and translation
- Advanced analytics dashboard
- Creator marketplace
- Content rating system

### Phase 4
- Commenting and collaboration
- Fractional licensing
- Content versioning
- Secondary market for licenses
- Creator funding/patronage

## Best Practices

### Performance
- Use Next.js Image optimization
- Code splitting for large components
- Lazy load modals and heavy sections
- Optimize animations with Framer Motion
- Monitor Core Web Vitals

### Security
- Validate all inputs server-side
- Use HTTPS for all communications
- Implement CORS properly
- Verify Story Protocol signatures
- Implement rate limiting

### User Experience
- Provide clear feedback on actions
- Smooth loading states
- Keyboard navigation support
- Mobile-first responsive design
- Accessible color contrast

## Troubleshooting

### Content Not Registering
- Ensure Story Protocol key is set
- Check content hash generation
- Verify user authentication
- Check browser console for errors

### Licensing Purchase Failed
- Verify license terms are valid
- Check creator wallet status
- Ensure sufficient balance (if real transactions)
- Check webhook logs

### Display Issues
- Clear browser cache
- Check dark mode settings
- Verify Tailwind CSS compilation
- Test in different browsers

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

- Documentation: [docs.ipnotes.io](https://docs.ipnotes.io)
- Discord Community: [discord.gg/ipnotes](https://discord.gg/ipnotes)
- Email Support: support@ipnotes.io
- GitHub Issues: [Report issues](https://github.com/ipnotes/ipnotes/issues)

## Acknowledgments

- [Story Protocol](https://storyprotocol.io) - IP registration and licensing
- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Shadcn/UI](https://ui.shadcn.com) - Component library
- [Framer Motion](https://www.framer.com/motion) - Animations

---

Built with by the IPNotes team. Protecting creators' intellectual property on-chain.
