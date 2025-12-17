# Resume Template System - Implementation Guide

## Overview

This system provides industry-specific and region-specific resume creation with dynamic template adaptation.

## Features Implemented

### 1. **Industry Selection** (16 Industries)
- Technology & Software
- Design & Creative
- Healthcare & Medical
- Finance & Banking
- Education & Academia
- Marketing & Sales
- Engineering
- Legal & Law
- Hospitality & Tourism
- Retail & E-commerce
- Manufacturing & Production
- Media & Journalism
- Consulting & Strategy
- Non-Profit & Social Work
- Government & Public Sector
- Other

### 2. **Regional Standards** (8 Regions)
- **United States**: No photo, 1-2 pages, MM/YYYY dates
- **Canada**: No photo, 1-2 pages, bilingual options
- **United Kingdom**: 2 pages CV format, detailed work history
- **European Union**: Europass format, photo optional, DD/MM/YYYY dates
- **Australia**: 2-3 pages, detailed, no photo
- **Asia**: Photo often required, detailed personal info
- **Latin America**: Photo common, detailed personal information
- **International**: Flexible format for global applications

### 3. **Template System**
- Database-driven templates
- Dynamic template selection
- Premium/Free template tiers
- Template thumbnails

## Database Schema

### Resume Model Fields
```prisma
model Resume {
  // ... existing fields
  industry            String?         // User's industry
  regionalStandard    String?         // Target region (US, CA, EU, etc.)
  thumbnailUrl        String?         // Generated preview image
}
```

## API Endpoints

### Templates
- `GET /api/templates` - Fetch all active templates
- `GET /api/seed/templates` - Seed default templates

### Resumes
- `POST /api/resumes` - Create resume (accepts industry & regionalStandard)
- `GET /api/resumes` - List user resumes
- `POST /api/resumes/[id]/thumbnail` - Generate resume thumbnail

## Usage

### Creating a Resume with Industry & Region

```tsx
const response = await fetch("/api/resumes", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "Software Engineer Resume",
    templateId: "template-id-here",
    industry: "technology",
    regionalStandard: "US",
  }),
});
```

### Using Formatting Utilities in Templates

```tsx
import {
  shouldIncludePhoto,
  formatResumeDate,
  getTemplateStyleAdjustments,
  getRecommendedSectionsOrder,
} from "@/lib/resume-formatting";

function MyTemplate({ data }: { data: ResumeData }) {
  const showPhoto = shouldIncludePhoto(data.regionalStandard);
  const styleAdj = getTemplateStyleAdjustments(data.regionalStandard);
  const sectionsOrder = getRecommendedSectionsOrder(
    data.industry,
    data.regionalStandard
  );

  return (
    <div>
      {showPhoto && <img src={data.personalInfo.photo} />}
      {/* Render sections in recommended order */}
      {sectionsOrder.map(section => renderSection(section))}
    </div>
  );
}
```

## Regional Formatting Examples

### Date Formatting
```tsx
import { formatResumeDate } from "@/lib/resume-formatting";

// US format
formatResumeDate("2024-01-15", "US") // "01/2024"

// EU format
formatResumeDate("2024-01-15", "EU") // "15/01/2024"
```

### Photo Inclusion
```tsx
import { shouldIncludePhoto } from "@/lib/resume-formatting";

shouldIncludePhoto("US")    // false
shouldIncludePhoto("EU")    // true
shouldIncludePhoto("ASIA")  // true
```

## Industry-Specific Sections

Each industry has recommended sections:

### Technology
- Recommended: skills, projects, experience, education
- Optional: certifications, github, portfolio
- Emphasis: Technical skills and project portfolio

### Healthcare
- Recommended: licenses, certifications, experience, education
- Optional: publications, research
- Emphasis: Certifications and clinical experience

### Design
- Recommended: portfolio, experience, skills, education
- Optional: awards, exhibitions
- Emphasis: Visual portfolio and creative projects

## Setup Instructions

### 1. Run Database Migration
```bash
pnpm db:migrate
```

### 2. Seed Templates
Visit in browser:
```
http://localhost:3000/api/seed/templates
```

Or use curl:
```bash
curl http://localhost:3000/api/seed/templates
```

### 3. Update Template Components

Each template component should use the formatting utilities:

```tsx
// Example: ModernTemplate.tsx
import {
  shouldIncludePhoto,
  formatResumeDate,
  getTemplateStyleAdjustments,
} from "@/lib/resume-formatting";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const showPhoto = shouldIncludePhoto(data.regionalStandard);
  const styleAdj = getTemplateStyleAdjustments(data.regionalStandard);

  return (
    <div className={`max-w-[${styleAdj.maxPages === 1 ? '210mm' : '297mm'}]`}>
      {/* Template content */}
    </div>
  );
}
```

## Constants Reference

### Industry Values
```typescript
"technology" | "design" | "healthcare" | "finance" | "education" |
"marketing" | "engineering" | "legal" | "hospitality" | "retail" |
"manufacturing" | "media" | "consulting" | "nonprofit" | "government" | "other"
```

### Regional Standard Values
```typescript
"US" | "CA" | "UK" | "EU" | "AU" | "ASIA" | "LATAM" | "INTERNATIONAL"
```

## File Structure

```
/constants/resume.ts              # Industry & regional constants
/lib/resume-formatting.ts         # Formatting utilities
/app/api/resumes/route.ts         # Resume CRUD with industry/region
/app/api/templates/route.ts       # Template fetching
/app/api/seed/templates/route.ts  # Template seeding
/types/index.d.ts                 # TypeScript definitions
/providers/ResumeProvider.tsx     # Resume state management
```

## Future Enhancements

### Thumbnail Generation
Currently using template thumbnails. For production:
1. Use Puppeteer/Playwright for server-side rendering
2. Generate actual resume preview with user data
3. Upload to cloud storage (S3, Cloudinary)
4. Store URL in `thumbnailUrl` field

### Advanced Regional Formatting
- Phone number formatting per region
- Address formatting
- Language-specific content
- Currency formatting

### Industry-Specific Templates
- Create specialized templates per industry
- Auto-suggest sections based on industry
- Industry-specific keywords for ATS optimization

## Testing

### Test Resume Creation Flow
1. Navigate to `/resumes/create`
2. Enter resume title
3. Click "Use Template"
4. Select industry (e.g., "Technology & Software")
5. Select regional standard (e.g., "United States")
6. Choose a template
7. Click "Create Resume"
8. Verify resume has correct industry and regionalStandard in database

### Test Template Adaptation
1. Create two resumes with different regions (US vs EU)
2. Verify US resume doesn't show photo field
3. Verify EU resume shows photo field
4. Check date formatting differences

## Support

For questions or issues, refer to:
- `/constants/resume.ts` - All industry and regional definitions
- `/lib/resume-formatting.ts` - Formatting utility functions
- `IMPLEMENTATION.md` - Overall project documentation
