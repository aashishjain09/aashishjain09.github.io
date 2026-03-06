# Ashish Jain - Portfolio Website

A modern, professional portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and deployed to **GitHub Pages** with **GitHub Actions**.

## Features

✨ **Modern Design**
- Professional, clean aesthetic with corporate styling
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions

🎨 **Dark Mode**
- Built-in dark/light theme toggle
- System preference detection
- Persists user choice

🤖 **Interactive Components**
- **GitHub Stats Widget** - Real-time GitHub contributions and stats
- **AI Chatbot** - Mistral AI-powered visitor engagement
- **Contact Form** - Integrated with Formspree for easy submissions

📁 **Content Sections**
- **Home** - Hero section with featured projects
- **About** - Professional background and skills
- **Projects** - AI/ML project showcase with GitHub links
- **Blog** - Technical articles and insights
- **Contact** - Email, contact form, and social links

🚀 **Performance**
- Static site generation for fast load times
- Automatic GitHub Pages deployment
- Optimized images and assets

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Theme**: next-themes
- **Icons**: lucide-react
- **AI**: Mistral AI API
- **Forms**: Formspree
- **Deployment**: GitHub Pages + GitHub Actions

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git
- GitHub account

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/aashishjain09/aashishjain09.github.io.git
   cd aashishjain09.github.io
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add:
   - `MISTRAL_API_KEY` - Your Mistral AI API key (get from [console.mistral.ai](https://console.mistral.ai))

4. **Update portfolio content**
   - Replace placeholder images in `/public`
   - Update contact form endpoint in `app/(routes)/contact/page.tsx`
   - Add your projects to `app/(routes)/projects/page.tsx`
   - Add blog posts to `/posts` directory
   - Update social links in `components/Footer.tsx`

5. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

## Building and Deployment

### Local Build
```bash
npm run build
```

This creates a static site in the `out/` directory ready for GitHub Pages.

### Deploy to GitHub Pages

1. **Create a GitHub repository named `aashishjain09.github.io`**
   (Replace `aashishjain09` with your GitHub username)

2. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/aashishjain09/aashishjain09.github.io.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Save

4. **Automatic Deployment**
   - The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically:
     - Build your site on every push to `main`
     - Deploy to the `gh-pages` branch
     - Your site will be live at `https://aashishjain09.github.io` within 1-2 minutes

## File Structure

```
.
├── app/                          # Next.js App Router
│   ├── (routes)/                # Route groups
│   │   ├── about/              # About page
│   │   ├── projects/           # Projects showcase
│   │   ├── blog/               # Blog page
│   │   └── contact/            # Contact page
│   ├── api/
│   │   └── chat/               # AI chatbot API endpoint
│   ├── layout.tsx              # Root layout with theme provider
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── components/                  # React components
│   ├── Header.tsx              # Navigation header
│   ├── Footer.tsx              # Site footer
│   ├── GitHubStats.tsx         # GitHub stats widget
│   └── ChatWidget.tsx          # AI chatbot widget
├── public/                      # Static assets
│   └── resume.pdf              # Your resume (add yours)
├── posts/                       # Blog post markdown files
├── styles/                      # Additional stylesheets
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── next.config.ts              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies

```

## Customization

### Update About Section
Edit `app/(routes)/about/page.tsx` to update:
- Professional bio
- Skills and expertise areas
- Career highlights

### Add Your Projects
Edit `app/(routes)/projects/page.tsx` - modify the `projects` array to include your real projects:
```typescript
const projects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Brief description",
    tags: ["Tag1", "Tag2"],
    github: "https://github.com/username/project",
    demo: "https://project-demo.com",
  },
  // ... more projects
];
```

### Add Blog Posts
Create `.md` files in `/posts` directory with frontmatter:
```markdown
---
title: "Post Title"
date: "2024-01-15"
excerpt: "Short summary..."
---

# Your blog content here
```

### Update Contact Form
1. Create a Formspree account at [formspree.io](https://formspree.io)
2. Create a new form and get your form ID
3. Update the endpoint in `app/(routes)/contact/page.tsx`:
   ```typescript
   fetch("https://formspree.io/f/YOUR_FORM_ID", ...)
   ```

### Add Your Photo
1. Add a professional photo to `/public` folder
2. Update the home page `app/page.tsx` to use it:
   ```typescript
   <Image 
     src="/your-photo.jpg" 
     alt="Your name"
     width={256}
     height={256}
   />
   ```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Mistral AI API Key (for chatbot)
MISTRAL_API_KEY=your_mistral_api_key_here

# Optional: GitHub API token (if using private repos)
GITHUB_TOKEN=your_github_token_here
```

Get your Mistral API key from: https://console.mistral.ai

## API Keys & Services

### Mistral AI (Chatbot)
1. Visit [console.mistral.ai](https://console.mistral.ai)
2. Sign up or log in
3. Create an API key
4. Add to `.env.local`: `MISTRAL_API_KEY=your_key`

### GitHub API (Stats Widget)
The GitHub stats widget uses the public GitHub API (no key required), but your API rate limit is higher with a token:
1. Visit [github.com/settings/tokens](https://github.com/settings/tokens)
2. Create a public access token
3. Add to `.env.local`: `GITHUB_TOKEN=your_token`

### Formspree (Contact Form)
1. Visit [formspree.io](https://formspree.io)
2. Sign up
3. Create a form
4. Use your form ID in the contact form endpoint

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance Optimization

The portfolio is optimized for:
- ✅ Fast initial load (< 2 seconds)
- ✅ Core Web Vitals (green scores)
- ✅ SEO optimized with metadata
- ✅ Mobile responsive design
- ✅ Dark mode support

Run Lighthouse for performance audit:
```bash
npm run dev
# Then open DevTools → Lighthouse
```

## Troubleshooting

### Build fails with Tailwind errors
- Make sure `globals.css` uses `@import "tailwindcss";`
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`

### GitHub Pages shows 404
- Ensure repository is named `aashishjain09.github.io` (with your username)
- Check GitHub Pages settings point to `gh-pages` branch
- Wait 1-2 minutes for deployment to complete

### Chatbot not responding
- Verify `MISTRAL_API_KEY` is set in `.env.local`
- Check API key is valid at [console.mistral.ai](https://console.mistral.ai)
- Check browser console for error messages

### Dark mode not working
- Clear localStorage: `localStorage.clear()`
- Refresh page
- Check browser console for errors

## Maintenance

### Monthly Tasks
- [ ] Check for npm package updates: `npm outdated`
- [ ] Update packages: `npm update`
- [ ] Review GitHub Actions logs for deployment issues
- [ ] Test all forms and interactive components

### Content Updates
- Add new blog posts regularly to `/posts`
- Update projects as you complete new work
- Keep about section current
- Update resume PDF when needed

## Performance Tips

1. **Optimize images** - Compress before adding to `/public`
2. **Use Next.js Image component** - Automatic optimization
3. **Minimize custom CSS** - Prefer Tailwind utilities
4. **Lazy load components** - Use React.lazy() for heavy components
5. **Monitor bundle size** - Run: `npm run build && npm run analyze`

## Security

- ✅ No sensitive data in code
- ✅ All API calls use environment variables
- ✅ Contact form uses secure Formspree service
- ✅ No database or backend needed
- ✅ Static site = no server vulnerabilities

## License

This portfolio template is open source. Feel free to fork and customize for your own use.

## Contributing

Found a bug or want to improve? Feel free to:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## Support

Need help?
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Tailwind CSS docs](https://tailwindcss.com/docs)
3. Check [GitHub Pages docs](https://pages.github.com)
4. Open an issue on GitHub

---

**Happy coding! 🚀**

Remember: Your portfolio is a living document. Keep it updated with your latest work and achievements!
