# Quick Reference - Resume Templates

## Template Overview

| # | Template | File | PDF Styles | Use Case |
|---|----------|------|------------|----------|
| 1 | Modern | `ModernTemplate.tsx` | `createModernStyles()` | Tech & Creative Industries |
| 2 | Professional | `ProfessionalTemplate.tsx` | `createProfessionalStyles()` | Corporate & Business |
| 3 | Minimalist | `MinimalistTemplate.tsx` | `createMinimalistStyles()` | Design & Creative |
| 4 | Executive | `ExecutiveTemplate.tsx` | `createExecutiveStyles()` | C-Level & Senior Management |
| 5 | Creative | `CreativeTemplate.tsx` | `createCreativeStyles()` | Marketing & Design |
| 6 | Glass | `GlassTemplate.tsx` | `createGlassStyles()` | Modern Tech & Startups |
| 7 | Technical | `TechnicalTemplate.tsx` | `createTechnicalStyles()` | Engineers & Developers |
| 8 | Academic | `AcademicTemplate.tsx` | `createAcademicStyles()` | Researchers & Educators |

## File Structure

```
ai-resume-builder/
├── components/resume/
│   ├── templates/
│   │   ├── ModernTemplate.tsx          ✅
│   │   ├── ProfessionalTemplate.tsx    ✅
│   │   ├── MinimalistTemplate.tsx      ✅
│   │   ├── ExecutiveTemplate.tsx       ✅
│   │   ├── CreativeTemplate.tsx        ✅
│   │   ├── GlassTemplate.tsx           ✅
│   │   ├── TechnicalTemplate.tsx       ✅ NEW
│   │   ├── AcademicTemplate.tsx        ✅ NEW
│   │   ├── TemplateSelector.tsx        ✅
│   │   └── ColorPicker.tsx             ✅
│   ├── ResumePreview.tsx               ✅ UPDATED
│   ├── ResumeBuilder.tsx               ✅
│   ├── ResumeEditor.tsx                ✅
│   ├── ATSOptimizer.tsx                ✅
│   └── CoverLetterChat.tsx             ✅ UPDATED
├── lib/
│   ├── resume-pdf-generator.tsx        ✅ MAJOR REFACTOR
│   └── store/
│       └── resume-store.ts             ✅
├── providers/
│   └── ResumeProvider.tsx              ✅ ZUSTAND WRAPPER
└── app/api/seed/templates/
    └── route.ts                        ✅ (8 templates)
```

## Template Features Comparison

### Layout Types

**Single Column:**
- Modern
- Professional
- Minimalist
- Technical
- Academic

**Two Column (Sidebar):**
- Executive (35% sidebar, light background)
- Creative (35% sidebar, colored background)
- Glass (40% sidebar, glassmorphism)

### Font Families

| Template | Web Font | PDF Font | Style |
|----------|----------|----------|-------|
| Modern | Inter | Helvetica | Sans-serif, modern |
| Professional | Georgia/Times | Times-Roman | Serif, traditional |
| Minimalist | Helvetica Neue | Helvetica | Sans-serif, clean |
| Executive | Playfair/Source Sans | Times-Roman | Mixed, elegant |
| Creative | Poppins/Roboto | Helvetica | Sans-serif, bold |
| Glass | Inter | Helvetica | Sans-serif, modern |
| Technical | Roboto/Fira Code | Courier | Monospace, technical |
| Academic | Merriweather/Lora | Times-Roman | Serif, scholarly |

### Color Usage

| Template | Primary Use | Secondary Use | Accent Use |
|----------|-------------|---------------|------------|
| Modern | Headings, badges | Text | Links |
| Professional | Border, headings | Text | Minimal |
| Minimalist | Job title, borders | Text | Minimal |
| Executive | Sidebar, headings | Text | Borders |
| Creative | Full sidebar bg | Text | Badges |
| Glass | Header bg, headings | Text | Borders |
| Technical | Border, headings | Text | Code blocks |
| Academic | Border, headings | Text | Minimal |

## Code Snippets

### Adding a New Template

1. **Create React Component:**
```tsx
// components/resume/templates/NewTemplate.tsx
import { ResumeData, ResumeTemplate } from "@/types";

export function NewTemplate({ data, template }: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, themeColor } = data;

  return (
    <div className="w-full h-full min-h-[297mm] bg-white p-12">
      {/* Your template design */}
    </div>
  );
}
```

2. **Add PDF Styles:**
```tsx
// lib/resume-pdf-generator.tsx
const createNewTemplateStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page },
    // Your PDF styles
  });
```

3. **Update ResumePreview:**
```tsx
// components/resume/ResumePreview.tsx
import { NewTemplate } from "./templates/NewTemplate";

// In switch statement:
case "newtemplate":
  return <NewTemplate data={resumeData} template={null} />;
```

4. **Update PDF Generator:**
```tsx
// lib/resume-pdf-generator.tsx
// In getStyles():
case "newtemplate":
  return createNewTemplateStyles(themeColor);

// Add to stylesMap:
const stylesMap = {
  // ...
  newtemplate: true,
};
```

## State Management

### Zustand Store Usage

```tsx
import { useResumeStore } from "@/lib/store/resume-store";

function MyComponent() {
  const {
    resumeData,
    updatePersonalInfo,
    addExperience,
    saveResume,
    downloadPDF,
  } = useResumeStore();

  // Use the state and actions
}
```

### Available Actions

```typescript
// Update operations
updatePersonalInfo(info: PersonalInfo)
updateSummary(summary: string)
addExperience(experience: WorkExperience)
updateExperience(id: string, experience: WorkExperience)
removeExperience(id: string)
addEducation(education: Education)
updateEducation(id: string, education: Education)
removeEducation(id: string)
addSkill(skill: Skill)
updateSkill(id: string, skill: Skill)
removeSkill(id: string)
addProject(project: Project)
updateProject(id: string, project: Project)
removeProject(id: string)

// Template & Theme
setTemplate(templateId: string)
setThemeColor(color: string)

// Persistence
saveResume(id?: string): Promise<void>
loadResume(id: string): Promise<void>
regenerateAssets(): Promise<void>
downloadPDF(): Promise<void>
```

## API Endpoints

### Template Seeding
```
GET /api/seed/templates
```
Seeds database with all 8 templates (development only)

### Resume Operations
```
POST   /api/resumes              - Create resume
GET    /api/resumes              - List resumes
GET    /api/resumes/[id]         - Get resume
PUT    /api/resumes/[id]         - Update resume
DELETE /api/resumes/[id]         - Delete resume
GET    /api/resumes/[id]/download - Download PDF
```

## Styling Guidelines

### Web Templates (React)
- Use Tailwind CSS classes
- Support dynamic `themeColor` prop
- Maintain A4 dimensions (210mm × 297mm)
- Use semantic HTML
- Ensure responsive design

### PDF Templates (@react-pdf/renderer)
- Use StyleSheet.create()
- Limited CSS support (no backdrop-blur, limited flexbox)
- Fonts: Helvetica, Times-Roman, Courier
- Colors: hex values only
- Dimensions: points (pt) or percentages

### Consistency Checklist
- [ ] Font sizes match (convert rem to pt)
- [ ] Colors identical (hex values)
- [ ] Spacing consistent (margins, padding)
- [ ] Layout structure same
- [ ] Section order identical
- [ ] Content mapping correct

## Troubleshooting

### PDF doesn't match preview
1. Check font family mapping
2. Verify color values (hex format)
3. Compare spacing (convert rem/px to pt)
4. Test with minimal data first

### Template not showing
1. Verify import in ResumePreview.tsx
2. Check switch case matches templateId
3. Ensure component exported correctly
4. Check for TypeScript errors

### State not updating
1. Verify useResumeStore() import
2. Check action is called correctly
3. Look for console errors
3. Ensure Zustand store is configured

### PDF generation fails
1. Check @react-pdf/renderer version
2. Verify data structure matches types
3. Look for unsupported CSS properties
4. Test with sample data

## Performance Tips

1. **Lazy load templates** - Use dynamic imports for large templates
2. **Memoize components** - Use React.memo for expensive renders
3. **Optimize PDF generation** - Generate on server when possible
4. **Cache resume data** - Use Zustand persist middleware
5. **Debounce updates** - Prevent excessive re-renders

## Next Features

Potential enhancements:
- [ ] Custom template builder
- [ ] Template marketplace
- [ ] Multi-page resume support
- [ ] Custom fonts in PDF
- [ ] Template preview thumbnails
- [ ] A/B testing for templates
- [ ] Template analytics
- [ ] Export to other formats (DOCX, HTML)
