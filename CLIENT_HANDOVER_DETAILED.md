# Project Handover Document & Service Agreement

**Client Name**: PrimeCarbar Travels  
**Project Name**: Custom Tourism Portal & Content Management System  
**Delivery Date**: June 26, 2026  
**Website URL**: https://primecarbar-dce43.web.app  
**Admin Panel**: https://primecarbar-dce43.web.app/admin-primecarbar98  

---

## 1. Project Overview & Cost Breakdown

This document confirms the successful completion, testing, and deployment of the PrimeCarbar Tourism Website. The project features a premium, responsive frontend tourism portal integrated with a custom-built secure administration dashboard.

### Billing & Pricing Table

| Service / Deliverable | Billing Type | Rate | Description |
| :--- | :--- | :--- | :--- |
| **Complete Digital Tourism Portal** | One-Time Fee | **LKR 28,500/=** | Frontend development, Admin control panel integration, content writing, search engine optimization, and custom image asset generation. |
| **Post-Launch Adjustments** | Support | **FREE** | Includes 2 full testing rounds/redeployments to handle minor layout adjustments, text modifications, and functional updates. |
| **Ongoing Maintenance & Support** | Monthly | **LKR 8,500/=** | Covers hosting, Firestore database monitoring, daily data backups, Cloudinary image storage optimization, and minor text/phone edits. |

---

## 2. In-Depth Website Features (Frontend)

The website is custom-engineered using modern web development practices (Next.js 14, TypeScript, Tailwind CSS, and Framer Motion) to deliver a fast, responsive, and visually stunning user experience.

### A. Core Platform Integrations
*   **Live Currency Swapper**: Integrates LKR, USD, and EUR conversion rates, allowing international travelers to view tour pricing in their home currency instantly.
*   **Language Translation System**: Fully localized UI translations supporting four key markets: **English, German, French, and Italian**.
*   **Automated Email Routing**: Inquiry forms route through an optimized background script (via FormSubmit) to deliver formatted booking emails directly to `primecarbar11@gmail.com`.
*   **Direct WhatsApp Redirection**: Auto-generates a formatted booking summary message and triggers the visitor's WhatsApp app to contact phone number `+94 71 792 2356` instantly on form submission.
*   **Database Cloud Backup**: Seamlessly saves a duplicate copy of all submissions to a secure Firebase cloud database (NoSQL Firestore) for permanent retrieval.

### B. Interactive Layout Sections
*   **Hero Slider with Search Widget**: Implements a cross-fading image slider with zoom animations. Includes a smart search widget to filter tours by destination, start date, and tour category.
*   **Value Badges Section**: Floating interactive cards highlighting Sri Lanka packages, Maldives packages, and combined tour packages.
*   **About Us & Asymmetric Collage**: Premium staggered image grid with interactive vision, mission, and stats tabs (1000+ Travelers, 50+ Packages, 25+ Destinations).
*   **Popular Destinations Bento Grid**: A responsive masonry layout filtering destinations by Culture, Beaches, Hill Country, and Adventure with expandable info text.
*   **Interactive Tours Gallery**: Auto-sliding day and shore excursions carousels with a uniform image lightbox viewer (Esc to close, Arrow keys to navigate).
*   **Dedicated Blogs Center (`/blogs`)**:
    *   **Listing view**: Displays articles in a grid format with a real-time title search and category filter.
    *   **Details view (`/blogs?slug=...`)**: Full-screen article reading layout, metadata headers (date, read time, category), sharing actions, and a recommended articles carousel.

---

## 3. Secure Admin Dashboard Features (`/admin-primecarbar98`)

The admin panel is private and handles real-time content changes and data tracking.

### A. Lead & Inquiry Management
*   **Inquiry Tracker Table**: Displays a real-time database query of all user bookings submitted through the frontend.
*   **Status Tabs**: Filters bookings into active groups: **All, New, Pending, Processing, Completed**.
*   **Status Switcher**: Interactive status dropdown menu to change booking status instantly in the Firestore database.

### B. Dynamic Content Management (CMS)
*   **Blog Configuration Manager**:
    *   **Toggle Switch**: Easily switch between showing default destination articles or showing custom articles created by you.
    *   **Article Form**: Form to add or edit articles (Title, URL Slug, Read Time, Category, Excerpt, Content, and Author).
    *   **Cloudinary Uploader**: Uploads feature images directly to Cloudinary and saves the secure image URLs.
*   **Tours & Excursions Manager**: Form to add, modify, or delete day excursions, shore excursions, and multi-day tours (including titles, descriptions, price values, durations, and cover images).
*   **Destinations Editor**: Modify available destinations, descriptions, and feature photographs.
*   **Global Settings Panel**: Modify primary hotline phone numbers, email addresses, and social media URLs (Facebook, Instagram, YouTube, LinkedIn) site-wide without editing code.

---

## 4. Maintenance Package Details (LKR 8,500/= / Month)

To guarantee the website remains fast, online, and updated, the monthly maintenance contract includes:

1.  **Hosting Infrastructure & Uptime**: 24/7 monitoring of the Firebase Hosting servers and database clusters.
2.  **Database Management & Backups**: Periodic backups of client inquiries, package information, and website settings.
3.  **Media Storage Maintenance**: Organizing, resizing, and optimizing Cloudinary media galleries to keep pages loading fast.
4.  **Content Assistance**: Up to 2 hours of monthly support to update contact details, hotline numbers, or update prices on existing packages.
5.  **Technical Optimization**: Deploying critical library updates and ensuring compatibility across new browsers.

---

**Prepared By**: Web Handover & Development Team  
**Authorized Signature**: Nirmal / DesigroIT  
**Client Acceptance**: PrimeCarbar Travels  

---
*For any immediate assistance or to run your first free feedback adjustment, please contact DesigroIT Support.*
