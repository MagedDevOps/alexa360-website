# Alexa360 Website Deployment Guide

## Project Overview
This is a React-based website for Alexa360, an AI-powered customer engagement solution company. The site is built with Vite, React, and Tailwind CSS.

## Prerequisites
- Node.js 18+ installed
- Git installed
- A domain registrar account (for alexa360.io)
- A deployment platform account (Vercel or Netlify)

## Deployment Options

### Option 1: Vercel (Recommended)
Vercel is excellent for React applications and provides automatic deployments, custom domains, and SSL certificates.

#### Steps:
1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Test locally:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Import your repository
   - Vercel will automatically detect it's a Vite project
   - Deploy!

5. **Custom Domain Setup:**
   - In Vercel dashboard, go to your project
   - Go to Settings > Domains
   - Add `alexa360.io` and `www.alexa360.io`
   - Follow the DNS configuration instructions

### Option 2: Netlify
Netlify is another excellent choice with similar features.

#### Steps:
1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build for production:**
   ```bash
   npm run build
   ```

3. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Drag and drop your `dist` folder, or connect your Git repository
   - Netlify will automatically configure the build settings

4. **Custom Domain Setup:**
   - In Netlify dashboard, go to Site settings > Domain management
   - Add custom domain `alexa360.io`
   - Follow the DNS configuration instructions

## DNS Configuration for alexa360.io

### For Vercel:
1. **A Record:** Point `@` to `76.76.19.61`
2. **CNAME Record:** Point `www` to `cname.vercel-dns.com`

### For Netlify:
1. **A Record:** Point `@` to `75.2.60.5`
2. **CNAME Record:** Point `www` to your Netlify site URL

### Alternative (CNAME only):
If your domain registrar supports CNAME for root domain:
1. **CNAME Record:** Point `@` to your deployment platform's domain
2. **CNAME Record:** Point `www` to your deployment platform's domain

## Domain Registrar Configuration

### Common Domain Registrars:

#### GoDaddy:
1. Login to your account
2. Go to DNS Management
3. Add the A and CNAME records as specified above

#### Namecheap:
1. Login to your account
2. Go to Domain List > Manage
3. Go to Advanced DNS
4. Add the A and CNAME records

#### Cloudflare:
1. Add your domain to Cloudflare
2. Update nameservers at your registrar
3. Add A and CNAME records in Cloudflare DNS

## SSL Certificate
Both Vercel and Netlify automatically provide SSL certificates for custom domains. The process is usually automatic, but may take a few minutes to a few hours.

## Testing Your Deployment

1. **Check the live site:** Visit your deployed URL
2. **Test custom domain:** Visit alexa360.io (may take up to 48 hours for DNS propagation)
3. **Test SSL:** Ensure https:// works
4. **Test mobile responsiveness:** Check on different devices
5. **Test performance:** Use tools like Google PageSpeed Insights

## Troubleshooting

### Common Issues:

1. **DNS not propagating:**
   - Wait up to 48 hours
   - Check with `nslookup alexa360.io`
   - Clear your browser cache

2. **SSL certificate issues:**
   - Wait for automatic provisioning (up to 24 hours)
   - Check domain configuration in your deployment platform

3. **Build errors:**
   - Check Node.js version (should be 18+)
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check for missing dependencies

4. **Images not loading:**
   - Ensure all images are in the `public` folder
   - Check file paths in your code
   - Verify file permissions

## Maintenance

### Regular Updates:
1. Keep dependencies updated
2. Monitor site performance
3. Check SSL certificate status
4. Update content as needed

### Monitoring:
- Set up uptime monitoring
- Monitor Core Web Vitals
- Check for broken links
- Monitor loading speeds

## Contact Information
For technical support with this deployment, contact your development team or refer to the platform-specific documentation.

---

**Note:** Replace all placeholder images in the `src/assets/` and `public/` directories with your actual images before deploying.
