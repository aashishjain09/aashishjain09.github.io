# Portfolio Setup Instructions

## 🎯 Next Steps to Launch Your Portfolio

### 1. Set Up Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` and add:
- **MISTRAL_API_KEY**: Get from [console.mistral.ai](https://console.mistral.ai)
- **GITHUB_TOKEN** (optional): Get from [github.com/settings/tokens](https://github.com/settings/tokens)

### 2. Personalize Your Content

#### Update Home Page
- Replace placeholder project descriptions
- Add your actual projects and their links

#### Update About Page (`app/(routes)/about/page.tsx`)
- Update professional bio
- Modify skills and expertise areas
- Change years of experience

#### Add Your Projects (`app/(routes)/projects/page.tsx`)
Replace the `projects` array with your actual projects:
```typescript
const projects = [
  {
    id: 1,
    title: "Your Real Project",
    description: "What you built and why it matters",
    tags: ["Python", "PyTorch", "LLMs"],
    github: "https://github.com/aashishjain09/your-project",
    demo: "#", // Add link to demo if available
  },
  // ... repeat for all 5-10 projects
];
```

#### Update Contact Information
- Email: `app/(routes)/contact/page.tsx` (lines with "your.email@example.com")
- Phone: Update phone number
- Location: Update city and country
- Social links: `components/Footer.tsx`

#### Set Up Contact Form
1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Get your form ID (format: `f/xxxxx`)
4. Update endpoint in `app/(routes)/contact/page.tsx`:
   ```typescript
   const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
   ```

#### Add Professional Photo
1. Add your professional photo to `/public` folder (e.g., `photo.jpg`)
2. Update `app/page.tsx` to use your image:
   ```typescript
   <Image src="/photo.jpg" alt="Ashish Jain" width={256} height={256} />
   ```
   (Replace the current placeholder gradient)

#### Add Your Resume
1. Add your resume PDF to `/public/resume.pdf`
2. Update links in `components/Footer.tsx` if needed

### 3. Update Social Links
Edit `components/Footer.tsx` and update:
- GitHub URL: `https://github.com/aashishjain09`
- LinkedIn URL: `https://linkedin.com/in/aashishjain09`
- Twitter/X URL: Add your profile

Edit `components/Header.tsx` GitHub links too.

### 4. Test Locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and test:
- ✅ All pages load correctly
- ✅ Dark mode toggle works
- ✅ Navigation between pages works
- ✅ Contact form submits
- ✅ GitHub stats widget shows your data
- ✅ Chat widget opens and responds
- ✅ Mobile responsive (test on phone or DevTools)

### 5. Set Up GitHub Repository

#### Option A: Create Fresh Repository
```bash
# Initialize git
git init
git add .
git commit -m "Initial portfolio commit"

# Create repo on github.com as 'aashishjain09.github.io'
git remote add origin https://github.com/aashishjain09/aashishjain09.github.io.git
git branch -M main
git push -u origin main
```

#### Option B: Use as Template
- Fork this repository on GitHub
- Rename to `aashishjain09.github.io`
- Clone locally and customize

### 6. Enable GitHub Pages

1. Go to repository Settings → Pages
2. Source: "Deploy from a branch"
3. Branch: `gh-pages`
4. Click Save
5. GitHub Actions will automatically deploy on next push

Verify settings:
```
Your site is live at: https://aashishjain09.github.io
```

### 7. First Deployment
```bash
git add .
git commit -m "Personalize portfolio"
git push origin main
```

Watch the deployment:
1. Go to GitHub repository → Actions
2. Check the "Deploy to GitHub Pages" workflow
3. Should complete in 1-2 minutes
4. Visit `https://aashishjain09.github.io` when done

### 8. Verify Everything Works

- [ ] Home page loads (`https://aashishjain09.github.io`)
- [ ] Navigation works (click About, Projects, Blog, Contact)
- [ ] Dark mode toggle works (☀️/🌙 button)
- [ ] Mobile responsive (test on phone)
- [ ] Contact form works (submit a test message)
- [ ] GitHub stats show your data
- [ ] Chat widget opens and responds to messages
- [ ] Resume PDF link works
- [ ] All social links are correct

### 9. Optional: Add Custom Domain

If you have a custom domain:

1. Go to Settings → Pages → Custom domain
2. Enter your domain (e.g., `ashishjain.dev`)
3. Configure DNS records at your domain provider:
   ```
   CNAME    www    aashishjain09.github.io
   A        @      185.199.108.153
   A        @      185.199.109.153
   A        @      185.199.110.153
   A        @      185.199.111.153
   ```
4. Enable "Enforce HTTPS"

## 📝 Content Checklist

Before launching, verify:

- [x] Professional photo added
- [x] About section updated with your bio
- [x] 5-10 projects added with details
- [x] Contact information correct
- [x] Resume PDF uploaded
- [x] Social links updated
- [x] Blog posts (optional but recommended - at least 2-3)
- [x] Environment variables configured
- [x] Contact form working

## 🚀 Maintenance

### Regular Updates
- Add new projects as you complete them
- Write blog posts on topics you learn
- Update resume when milestones achieved
- Keep dependencies updated: `npm update`

### Check Deployment Status
```bash
# View deployment logs
git log --oneline

# Check GitHub Actions
# Visit: https://github.com/aashishjain09/aashishjain09.github.io/actions
```

## 🐛 Common Issues

**Q: Site shows 404**
- A: Wait 1-2 minutes for deployment
- Check that gh-pages branch exists
- Verify Settings → Pages points to gh-pages

**Q: My changes aren't showing**
- A: Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R)
- Clear cache: DevTools → Network → Disable cache
- Wait for GitHub Actions to complete

**Q: Contact form not working**
- A: Verify Formspree form ID is correct
- Check `.env.local` has MISTRAL_API_KEY (for chatbot, not form)
- Test with valid email address

**Q: Chat widget not responding**
- A: Verify .env.local has MISTRAL_API_KEY
- APIkey must be valid at console.mistral.ai
- Check browser console for error messages

**Q: GitHub stats not showing**
- A: Widget uses public GitHub API (works by default)
- Check your GitHub profile is public
- Refresh page after push to ensure latest data

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [GitHub Pages Docs](https://pages.github.com)
- [Mistral AI Docs](https://docs.mistral.ai)
- [Formspree Docs](https://formspree.io/help)

## ✅ You're Ready!

Your portfolio is now:
- ✅ Fully functional
- ✅ Professional looking
- ✅ Dark mode enabled
- ✅ AI chatbot powered
- ✅ GitHub integrated
- ✅ Contact form ready
- ✅ Deployed to GitHub Pages
- ✅ SEO optimized

**Share your portfolio with:**
- LinkedIn
- Twitter/X
- GitHub bio
- Email signature
- Resume/CV

---

**Questions?** Check the README.md for full documentation.

**Happy building! 🎉**
