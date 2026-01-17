# PrakritiNutra™ Interactive Prototype

## 🌟 Overview

An AI-enabled personalized nutrition platform that translates Ayurveda's 3,000-year-old Prakriti wisdom into actionable dietary recommendations and product selections.

## 🚀 Quick Start

### Opening the Prototype

**Method 1: Double-Click**
- Navigate to this folder
- Double-click `index.html`
- Opens in your default browser

**Method 2: Manual Browser Open**
- Open Chrome, Firefox, or Edge
- Press `Ctrl+O` (Windows) or `Cmd+O` (Mac)
- Select `index.html` from this folder

## 📱 Features

### 1. Prakriti Assessment
- 15 scientifically-designed questions
- Covers physical, mental, and lifestyle characteristics
- Auto-advancing quiz flow with progress tracking

### 2. Dosha Classification
- AI-powered scoring algorithm
- Calculates Vata, Pitta, Kapha percentages
- Determines primary and secondary doshas

### 3. Personalized Insights
- Physical characteristics
- Mental qualities
- Dietary guidelines
- Lifestyle recommendations

### 4. Product Configurator
- 15 products across 5 categories
- Dosha-specific filtering
- Nutritional information display
- Price points and benefits

## 🎯 Product Categories

| Category | Vata | Pitta | Kapha | Price |
|----------|------|-------|-------|-------|
| Breakfast Malts | Golden Morning Malt | Energize Malt Blend | Vitality Malt Mix | ₹75 |
| Protein Blends | Air Element Protein | Fire Balance Protein | Earth Element Protein | ₹95 |
| Synbiotic Drinks | Vata Gut Harmony | Pitta Gut Calm | Kapha Gut Energize | ₹85 |
| Nutrition Bars | Vata Energy Bar | Pitta Power Bar | Kapha Vitality Bar | ₹50 |
| Therapeutic Pastes | Vata Rejuvenation | Pitta Cooling | Kapha Revitalizing | ₹120 |

## 🎨 Design System

**Vata Colors** — Cool blues and purples (Air & Space)  
**Pitta Colors** — Warm oranges and yellows (Fire & Water)  
**Kapha Colors** — Grounding greens and browns (Earth & Water)

**Typography**
- Headings: Playfair Display (elegant serif)
- Body: Inter (modern sans-serif)

## 📂 File Structure

```
Amproj/
├── index.html          # Main application
├── styles.css          # Design system (600+ lines)
├── app.js             # Logic & algorithm (850+ lines)
├── README.md          # This file
└── assets/
    ├── hero_background_*.png
    ├── vata_visual_*.png
    ├── pitta_visual_*.png
    ├── kapha_visual_*.png
    ├── breakfast_malt_*.png
    ├── protein_blend_*.png
    ├── gut_drink_*.png
    ├── nutrition_bar_*.png
    └── therapeutic_paste_*.png
```

## 🧪 Testing

**Verified Features**
- ✅ All 15 assessment questions functional
- ✅ Dosha calculation algorithm accurate
- ✅ Results visualization working correctly
- ✅ Product filtering by dosha type
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions

**Test Case Example**
- Answered all questions with "Vata" options
- Result: 100% Vata, 0% Pitta, 0% Kapha ✓
- Products shown: 5 Vata-specific items ✓

## 🌐 Deployment Options

### Local Demo (Current)
- No internet required
- Open `index.html` directly
- Perfect for presentations

### Cloud Hosting (Optional)
1. **GitHub Pages** (Free)
   - Create GitHub repository
   - Upload all files
   - Enable Pages in Settings

2. **Netlify/Vercel** (Free)
   - Drag-and-drop folder
   - Instant deployment
   - Custom domain support

3. **AWS S3** (Static Hosting)
   - Upload to S3 bucket
   - Enable static website hosting
   - Configure CloudFront CDN

## 🎓 How to Demo

### For Investors (2-3 minutes)
1. **Landing** — Explain value proposition (30s)
2. **Assessment** — Complete quiz or skip through (60s)
3. **Results** — Show dosha breakdown (30s)
4. **Products** — Highlight personalized recommendations (30s)

### For Technical Stakeholders
- Show algorithm logic in `app.js`
- Explain dosha scoring system
- Discuss backend integration points
- Review design system architecture

### For Business Users
- Focus on user experience flow
- Highlight product portfolio
- Discuss unit economics (₹75 MRP, ₹25 COGS)
- Show market segmentation (Vata/Pitta/Kapha)

## 📊 Business Metrics

**Unit Economics**
- Production Cost: ₹25 per 50g sachet
- MRP: ₹75
- Gross Margin: 50%+

**Product Portfolio**
- 15 SKUs across 5 categories
- 3 dosha variants per category
- Price range: ₹50 - ₹120

**Technology Readiness**
- Visual prototype stage
- Ready for backend integration
- Scalable architecture

## 🔧 Customization

### Changing Colors
Edit CSS variables in `styles.css` (lines 13-27)

### Adding Questions
Add to `questions` array in `app.js` (starting line 13)

### Adding Products
Add to `products` array in `app.js` (starting line 127)

### Modifying Algorithm
Edit `calculateResults()` function in `app.js` (line 469)

## 📞 Support

For questions about this prototype:
- Review `walkthrough.md` in the brain folder for detailed documentation
- Check `implementation_plan.md` for technical architecture
- Examine `task.md` for development checklist

## 📜 License

This prototype is property of PrakritiNutra™. All rights reserved.

---

**Status**: ✅ Production Ready for Demos  
**Last Updated**: January 2026  
**Version**: 1.0.0
