# Early Retirement Incentive Programme Website

A comprehensive website for the South African Public Service Early Retirement Programme (ERP) and Voluntary Exit Programme (VEP) 2025-2027.

**Created by:** Sabata Makhele
**Purpose:** Help public service employees make informed retirement decisions with accurate tax calculations

## Features

- 📋 Complete programme overview and summary
- 🧮 Interactive calculator for retirement incentives with tax calculation
- 💵 SARS Withdrawal Benefit Tax Table (2026 tax year) for accurate net payment estimates
- ✅ Eligibility criteria and requirements
- 📞 Contact information and resources
- 💰 Breakdown of benefits and coverage
- 📄 Direct PDF download link to official circular
- 📱 Fully responsive design (mobile-friendly)

## Programme Details

### Early Retirement Programme (Ages 55-59)
- Retirement without pension penalties
- Financial incentive: 2 weeks' salary per year (first 20 years) + 1 week per additional year
- Application period: 15 October 2025 - 30 November 2025

### Voluntary Exit Programme (Ages 60-63)
- Normal retirement with financial incentive
- Financial incentive: 2 weeks' salary per year (first 10 years) + 1 week per additional year
- Application period: 15 October 2025 - 30 November 2025

## How to Deploy on GitHub Pages

1. **Create a new repository on GitHub**
   - Go to [GitHub](https://github.com) and sign in
   - Click "New" repository
   - Name it (e.g., `early-retirement-incentive`)
   - Make it public
   - Don't initialize with README (we already have files)

2. **Push your files to GitHub**
   ```bash
   cd C:\repos\early-retirement-incentive
   git init
   git add .
   git commit -m "Initial commit: Early retirement incentive website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/early-retirement-incentive.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings"
   - Scroll to "Pages" in the left sidebar
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be published at: `https://YOUR-USERNAME.github.io/early-retirement-incentive/`

## File Structure

```
early-retirement-incentive/
│
├── index.html          # Main HTML file
├── styles.css          # Stylesheet
├── script.js           # Calculator functionality
├── README.md           # This file
└── Early retirement.pdf # Source document (reference)
```

## Calculator Usage

1. Enter your age (55-63 years)
2. Enter your annual salary
   - For Levels 1-10: Enter your basic salary
   - For SMS (Levels 11-16): Enter your total package
3. Enter your pensionable percentage
   - Default: 100% for Levels 1-10
   - For SMS: Usually 60%, 70%, or 75% depending on your package
4. Enter your years of pensionable service (minimum 10 years)
5. Click "Calculate Incentive"
6. View your estimated financial incentive including:
   - Gross incentive (before tax)
   - Withdrawal benefit tax deduction (first R27,500 tax-free!)
   - Net incentive (after tax)

**Note:** The calculator uses the SARS Withdrawal Benefit Tax Table (2026 tax year: 1 March 2025 – 28 February 2026). The calculation assumes this is your first/only withdrawal benefit. If you've previously withdrawn from retirement funds, your actual tax will be higher due to cumulative taxation. Consult your HR department and tax advisor for precise calculations.

## Important Disclaimers

- This is an informational website based on DPSA Circular Nr 38 of 2025
- Not an official government website
- For official applications, contact your department's HR office
- Tax will apply to all payments according to SARS regulations
- Applications are subject to approval and not automatic

## Contact Information

### DPSA Officials Responsible for ERP:

- **Ms Nomsa Rilityane**
  Email: NomsaR@dpsa.gov.za
  Tel: (012) 336 1285

- **Ms Motaung Salome**
  Email: Salomem@dpsa.gov.za
  Tel: (012) 336 1072

- **Ms Mkhwanazi Gladys**
  Email: gladysn@dpsa.gov.za
  Tel: (012) 336 1072

## Additional Resources

- [GEPF Website](https://www.gepf.gov.za) - Government Employees Pension Fund
- [DPSA Website](https://www.dpsa.gov.za) - Department of Public Service and Administration

## SEO Features

The website includes comprehensive SEO optimization:
- ✅ Meta tags for search engines
- ✅ Open Graph tags for social media sharing (Facebook, LinkedIn)
- ✅ Twitter Card tags
- ✅ Structured Data (JSON-LD) for rich search results
- ✅ Sitemap.xml for search engine indexing
- ✅ Robots.txt for crawler guidance
- ✅ Semantic HTML5 markup
- ✅ Mobile-responsive design
- ✅ Fast loading performance

## Browser Compatibility

The website is compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Author

**Sabata Makhele**

Dedicated to helping South African public service employees make informed retirement decisions through accessible, accurate information and tools.

## License

This project is created for informational purposes based on publicly available government circulars.

**Disclaimer:** This calculator provides estimates only. Not affiliated with DPSA, SARS, or GEPF. Always consult with your HR department and tax advisor for official calculations.

## Acknowledgments

- Based on DPSA Circular Nr 38 of 2025 - Department of Public Service and Administration
- Tax calculations based on SARS Budget Tax Guide (updated 21 May 2025)
- Created to serve the South African Public Service community
