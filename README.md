# Alexa360 Website

A modern, responsive website for Alexa360 - AI-powered customer engagement solutions.

## Features

- 🌐 **Bilingual Support** - English and Arabic
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Fast Performance** - Built with Vite and optimized
- 🎨 **Modern Design** - Clean, professional UI with Tailwind CSS
- 🔄 **Easy Deployment** - Ready for Vercel, Netlify, or any static host

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Replacing Placeholder Images

The website currently uses placeholder images from Unsplash. To replace them with your actual assets:

### 1. Hero Background
- Replace the `heroBackground` URL in `App.jsx` (line 17)
- Recommended size: 1920x1080px
- Format: JPG or PNG

### 2. Section Graphics
- Replace the following URLs in `App.jsx`:
  - `aboutGraphic` (line 18) - About section image
  - `benefitsIcon` (line 19) - Benefits section icon
  - `testimonialsGraphic` (line 20) - Testimonials section image
  - `contactGraphic` (line 21) - Contact section image
  - `faqGraphic` (line 22) - FAQ section image

### 3. Logo
- Replace the placeholder logo in the navigation (currently shows "A" in a circle)
- Add your logo to `public/alexa360-logo.jpg`
- Update the logo code in `App.jsx` (around line 427)

### 4. Client Logos
- Add your client logos to the `public/client-logos/` directory
- Update the client logos section in `App.jsx` (around line 765)
- Recommended size: 200x80px for each logo

## Deployment

See `DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

### Quick Deploy Options:

**Vercel (Recommended):**
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

**Netlify:**
1. Run `npm run build`
2. Drag `dist` folder to Netlify
3. Configure custom domain

## Custom Domain Setup

To use your custom domain `alexa360.io`:

1. Deploy your site to Vercel or Netlify
2. Add custom domain in platform settings
3. Configure DNS records:
   - **A Record:** `@` → Platform IP
   - **CNAME Record:** `www` → Platform domain
4. Wait for DNS propagation (up to 48 hours)

## Project Structure

```
├── public/                 # Static assets
│   ├── client-logos/      # Client company logos
│   └── alexa360-logo.jpg  # Main logo
├── src/
│   ├── components/ui/     # Reusable UI components
│   ├── assets/           # Image assets (replace placeholders)
│   └── main.jsx          # App entry point
├── App.jsx               # Main application component
├── App.css              # Custom styles
└── index.html           # HTML template
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Responsive Design** - Mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Support

For technical support or questions about this website, please contact your development team.

---

**Note:** This website is ready for production deployment. Make sure to replace all placeholder images with your actual assets before going live.
