# Deployment Guide

## Quick Start

Your portfolio is production-ready and can be deployed immediately.

### Prerequisites
- GitHub repository connected
- Vercel project connected
- Domain configured (optional)

### Deploy to Vercel

1. **From v0 Preview**:
   - Click the "Publish" button in the top right
   - Vercel will automatically build and deploy

2. **From Terminal**:
   ```bash
   npm run build
   vercel --prod
   ```

3. **From GitHub**:
   - Push to main branch
   - Vercel auto-deploys (if configured)

---

## Environment Variables

All required variables are pre-configured:

### Form Submission
- **Formspree Form ID**: `xjvbyyrd` (embedded in contact-section.tsx)
- No additional setup needed for contact form

### Analytics
- **Vercel Analytics**: Already configured in layout.tsx
- Tracks page views automatically

---

## Performance Checklist

Before deploying, verify:

```bash
npm run build
# ✅ Build completes with no errors
# ✅ No TypeScript errors
# ✅ No ESLint warnings (important ones only)

# Run Lighthouse audit
npm run lighthouse
# Target: Performance >95, Accessibility >95, Best Practices >95, SEO 100
```

---

## Post-Deployment

### Verify Deployment
1. Check your Vercel deployment URL
2. Test all interactive features:
   - ⌘K command palette
   - Contact form submission
   - Navigation links
   - Mobile responsiveness

### Monitor
- Vercel Analytics dashboard
- Form submissions via Formspree
- Web Vitals (Vercel tracks automatically)

---

## SEO Verification

After deployment, verify SEO:

1. **Google Search Console**:
   - Add your domain
   - Submit sitemap
   - Monitor indexing

2. **Meta Tags**:
   - Check page source for Open Graph tags
   - Verify Twitter card tags
   - Confirm favicon is served

3. **Structure Data**:
   - Use Google's Structured Data Test Tool
   - Verify schema.org markup

---

## Custom Domain

To add a custom domain:

1. In Vercel project settings → Domains
2. Add your custom domain
3. Update DNS records (Vercel provides instructions)
4. Update `openGraph.url` in app/layout.tsx

---

## Troubleshooting

### Build Fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Form Not Working
- Verify Formspree form ID: `xjvbyyrd`
- Check form endpoint in contact-section.tsx
- Test with real email address

### Mobile Issues
- Clear browser cache
- Test in incognito/private mode
- Check viewport width is 360-1440px

### Performance Issues
- Check Lighthouse audit
- Optimize image sizes
- Verify next/image is used
- Check for render-blocking scripts

---

## Maintenance

### Monthly
- Monitor analytics
- Check for dead links
- Review form submissions
- Update projects if needed

### Quarterly
- Update dependencies: `npm update`
- Check Lighthouse score
- Review Web Vitals
- Test all functionality

---

## Contact Form Setup (Optional)

The form is pre-configured with Formspree:

**Current Setup**:
- Endpoint: `https://formspree.io/f/xjvbyyrd`
- Fields: name, email, subject, message
- Validation: All fields required
- Success: Toast notification

**To Change Endpoint**:
1. Create new form at formspree.io
2. Update URL in `components/contact-section.tsx`
3. Test submission
4. Deploy

---

## Version Control

All changes are committed and pushed to GitHub:

```bash
git log --oneline | head -10
# See commit history
# All three parts documented in commit messages
```

---

## Performance Metrics

Target metrics for deployment:

- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.8s
- **Lighthouse Score**: > 95

---

## Security

✅ Security features implemented:

- HTTPS only (Vercel enforces)
- Content Security Policy ready
- No sensitive data in code
- Form validation prevents injection
- Environment variables secured

---

## Next Steps

1. ✅ Build & test locally
2. ✅ Deploy to Vercel
3. ✅ Verify deployment
4. ✅ Add custom domain (optional)
5. ✅ Setup monitoring

---

## Support

If issues occur:

1. Check Vercel deployment logs
2. Review browser console errors
3. Check network tab in DevTools
4. Verify environment variables
5. Clear cache and rebuild

---

**Deployment Status**: ✅ READY
**Last Updated**: July 28, 2026
**Version**: 1.0 (Production)
