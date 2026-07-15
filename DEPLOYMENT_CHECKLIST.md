# 🚀 Deployment Checklist - SEO Version

## Before Deploying to Firebase

### 1. Build the Project
```bash
cd /home/nirmal/Desktop/Tourism/primecarbar
npm run build
```

**Check for:**
- ✅ No TypeScript errors
- ✅ All pages generated successfully
- ✅ Sitemap.xml generated (should be in `out/sitemap.xml`)
- ✅ Robots.txt generated (should be in `out/robots.txt`)

### 2. Verify Generated Files
```bash
# Check sitemap contains all pages
cat out/sitemap.xml | grep -c "<url>"
# Should show: 30 (or more)

# Check robots.txt exists
cat out/robots.txt
# Should show sitemap URL and allow/disallow rules

# Check homepage has schema
cat out/index.html | grep -o "application/ld+json" | wc -l
# Should show: 2 (Organization + WebSite schema)
```

### 3. Test Locally (Optional but Recommended)
```bash
# Install serve if not installed
npm install -g serve

# Serve the out directory
cd out
serve -p 3000

# Open in browser: http://localhost:3000
# Test:
# - Homepage loads correctly
# - Navigation works
# - Images display
# - Meta tags present (View Page Source)
```

## Deploy to Firebase

### 4. Deploy
```bash
cd /home/nirmal/Desktop/Tourism/primecarbar
firebase deploy
```

### 5. Verify Deployment
After deployment, check these URLs:

```
✅ https://primecarbar.com
✅ https://primecarbar.com/sitemap.xml
✅ https://primecarbar.com/robots.txt
✅ https://primecarbar.com/tours
✅ https://primecarbar.com/destinations
✅ https://primecarbar.com/contact
```

### 6. Test SEO Elements

**View Page Source** on homepage and check for:

```html
✅ <title> tag contains "PrimeCarbar - Premium Sri Lanka Tour Operator"
✅ <meta name="description"> is present
✅ <meta property="og:title"> is present
✅ <meta name="twitter:card"> is present
✅ <link rel="canonical"> is present
✅ <script type="application/ld+json"> appears (2 times)
```

**Test with SEO Tools:**
1. Rich Results Test: https://search.google.com/test/rich-results
   - Enter: https://primecarbar.com
   - Should detect: Organization and WebSite schemas

2. Mobile-Friendly Test: https://search.google.com/test/mobile-friendly
   - Should show: "Page is mobile friendly"

3. PageSpeed Insights: https://pagespeed.web.dev
   - Test: https://primecarbar.com
   - Target: 80+ score

## Post-Deployment SEO Tasks

### 7. Google Search Console (CRITICAL - Do within 24 hours)

```
1. Go to: https://search.google.com/search-console
2. Add property: https://primecarbar.com
3. Verify using HTML meta tag:
   - Copy verification code
   - Edit: src/app/layout.tsx
   - Find: verification: { google: "your-google-verification-code-here" }
   - Paste your code
   - Rebuild and redeploy
   - Click "Verify" in Search Console

4. Submit sitemap:
   - In Search Console: Sitemaps > Add new sitemap
   - Enter: sitemap.xml
   - Click Submit
   - Wait for processing (5-10 minutes)
   - Should show: "Success" with ~30 URLs discovered

5. Request indexing for main pages:
   - URL Inspection tool
   - Test URL: https://primecarbar.com
   - Click "Request Indexing"
   - Repeat for:
     * https://primecarbar.com/tours
     * https://primecarbar.com/destinations
     * https://primecarbar.com/contact
```

### 8. Google Business Profile

```
1. Go to: https://business.google.com
2. Create business profile:
   - Name: PrimeCarbar Travels
   - Category: Tour Operator
   - Location: [Your Sri Lanka office address]
   - Phone: +94 71 792 2356
   - Website: https://primecarbar.com
   
3. Complete profile:
   - Add business description
   - Upload 10+ photos
   - Add business hours
   - Add services list
   
4. Verify business:
   - Choose verification method (postcard/phone/email)
   - Complete verification process
```

### 9. Bing Webmaster Tools

```
1. Go to: https://www.bing.com/webmasters
2. Sign in with Microsoft account
3. Add site: https://primecarbar.com
4. Verify using HTML meta tag (same as Google)
5. Submit sitemap: https://primecarbar.com/sitemap.xml
6. Done!
```

### 10. Analytics Setup

```bash
# Install Next.js third-party package
npm install @next/third-parties

# Then add to src/app/layout.tsx:
import { GoogleAnalytics } from '@next/third-parties/google'

# Add in <body>:
<GoogleAnalytics gaId="G-XXXXXXXXXX" />
```

Get GA4 Measurement ID:
1. Go to: https://analytics.google.com
2. Create account/property for primecarbar.com
3. Get Measurement ID (starts with G-)
4. Add to code above
5. Rebuild and deploy

## Monitoring

### Daily (First Week)
```
✅ Check Google Search Console for crawl errors
✅ Check if site appears in Google: site:primecarbar.com
✅ Monitor Analytics for any traffic
```

### Weekly (First Month)
```
✅ Check keyword rankings (manual search)
✅ Review Search Console performance
✅ Check for any 404 errors
✅ Monitor page load speed
```

### Monthly (Ongoing)
```
✅ Review organic traffic trends
✅ Check keyword position changes
✅ Update content as needed
✅ Get and respond to reviews
✅ Check backlink profile
```

## Troubleshooting

### "Sitemap not found" error
```bash
# Check if sitemap.xml is in out folder:
ls -la out/sitemap.xml

# If missing, rebuild:
npm run build

# If still missing, check src/app/sitemap.ts exists
```

### "Page not indexed" after 1 week
```
1. Check robots.txt isn't blocking
2. Request indexing manually in Search Console
3. Check page loads correctly (no 404/500 errors)
4. Verify sitemap submitted successfully
5. Check Google Search Console Coverage report
```

### "Schema validation errors"
```
1. Go to: https://validator.schema.org
2. Enter your page URL
3. Fix any errors shown
4. Rebuild and redeploy
```

## Quick Command Reference

```bash
# Full deployment workflow
npm run build                    # Build the project
firebase deploy                  # Deploy to hosting

# Check production site
curl -I https://primecarbar.com  # Check if site is up
curl https://primecarbar.com/robots.txt  # Check robots.txt
curl https://primecarbar.com/sitemap.xml # Check sitemap

# Local testing
npm run dev                      # Development server
npm run build                    # Production build
cd out && serve -p 3000          # Test production build locally
```

## Success Metrics

### Week 1:
- ✅ Site indexed in Google
- ✅ Appears for brand search "primecarbar"
- ✅ No errors in Search Console
- ✅ 5-10 pages indexed

### Week 2:
- ✅ 20+ pages indexed
- ✅ Appears for "primecarbar sri lanka"
- ✅ First organic visitors in Analytics
- ✅ Google Business Profile verified

### Month 1:
- ✅ 30+ pages indexed
- ✅ 10-30 organic visitors/day
- ✅ Ranking for long-tail keywords
- ✅ 2-5 inquiries from organic search

---

## Notes

**Important:** 
- SEO takes 2-3 months to show significant results
- Don't panic if rankings are low initially
- Focus on creating quality content and getting reviews
- Monitor Search Console regularly for issues

**Contact for Issues:**
- Check SEO_IMPLEMENTATION.md for detailed troubleshooting
- Check SEO_QUICK_START.md for action plans

---

**Last Updated:** 2026-07-07
**Version:** 1.0
