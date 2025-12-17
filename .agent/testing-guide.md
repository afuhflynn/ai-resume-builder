# Testing Guide - Resume PDF & Preview Consistency

## Pre-Testing Setup

### 1. Database Setup
Ensure your database is running and seeded with templates:

```bash
# If not already done, run migrations
npx prisma migrate dev

# Seed templates (development only)
# Visit: http://localhost:3000/api/seed/templates
# Or run: curl http://localhost:3000/api/seed/templates
```

### 2. Environment Variables
Verify `.env` file contains:
- Database connection string
- Authentication keys
- AI API keys (for AI features)

## Testing Workflow

### Phase 1: Template Rendering (Web Preview)

**Test each template individually:**

1. **Modern Template**
   - Navigate to resume editor
   - Select "Modern" template
   - Verify:
     - ✓ Header with name and job title
     - ✓ Contact info row
     - ✓ Two-column layout (experience left, skills right)
     - ✓ Theme color applied to headings
     - ✓ Clean, contemporary styling

2. **Professional Template**
   - Switch to "Professional" template
   - Verify:
     - ✓ Traditional serif fonts
     - ✓ Border under header
     - ✓ Single-column layout
     - ✓ ATS-friendly design
     - ✓ Minimal decorative elements

3. **Minimalist Template**
   - Switch to "Minimalist" template
   - Verify:
     - ✓ Centered header
     - ✓ Ultra-clean typography
     - ✓ Left border accent on experience items
     - ✓ Generous whitespace
     - ✓ Monochromatic color scheme

4. **Executive Template**
   - Switch to "Executive" template
   - Verify:
     - ✓ Two-column layout with sidebar (35% / 65%)
     - ✓ Profile circle with initial
     - ✓ Sidebar contains: contact, skills, education
     - ✓ Main area contains: summary, experience, projects
     - ✓ Sophisticated, professional styling

5. **Creative Template**
   - Switch to "Creative" template
   - Verify:
     - ✓ Two-column layout with colored sidebar
     - ✓ Sidebar background uses theme color
     - ✓ White text in sidebar
     - ✓ Bold, vibrant design
     - ✓ Skill badges in sidebar

6. **Glass Template**
   - Switch to "Glass" template
   - Verify:
     - ✓ Colored header background
     - ✓ Glassmorphism cards (semi-transparent)
     - ✓ Two-column grid layout
     - ✓ Modern, sleek appearance
     - ✓ Backdrop blur effects

7. **Technical Template** (NEW)
   - Switch to "Technical" template
   - Verify:
     - ✓ Monospace fonts for technical feel
     - ✓ Border under header
     - ✓ Code-style skill badges
     - ✓ Clean, structured layout
     - ✓ Engineer-focused design

8. **Academic Template** (NEW)
   - Switch to "Academic" template
   - Verify:
     - ✓ Serif fonts (formal, scholarly)
     - ✓ Centered header
     - ✓ Education section prominent
     - ✓ Justified text alignment
     - ✓ Traditional academic styling

### Phase 2: PDF Generation

**For each template above:**

1. Click "Download PDF" button
2. Open downloaded PDF
3. Compare side-by-side with web preview
4. Verify:
   - ✓ Layout matches exactly
   - ✓ Colors are consistent
   - ✓ Fonts are appropriate (Helvetica/Times/Courier)
   - ✓ Spacing and margins match
   - ✓ All content is present
   - ✓ No text overflow or cutoff
   - ✓ Links are clickable (email, LinkedIn, website)

### Phase 3: Dynamic Theme Colors

**Test color customization:**

1. Select any template
2. Change theme color using color picker
3. Verify web preview updates immediately
4. Download PDF
5. Verify PDF uses the new theme color
6. Test with multiple colors:
   - Blue (#2563eb) - default
   - Green (#059669)
   - Purple (#7c3aed)
   - Pink (#ec4899)
   - Custom color

### Phase 4: Resume Creation Methods

**Test all creation workflows:**

1. **From Scratch**
   - Click "Create New Resume"
   - Select "Start from Scratch"
   - Fill in personal info, experience, education, skills
   - Switch between templates
   - Verify data persists across template changes
   - Download PDF

2. **From Template**
   - Click "Create New Resume"
   - Select "Use Template"
   - Choose a template with sample data
   - Verify sample data loads correctly
   - Edit the data
   - Download PDF

3. **Import from PDF**
   - Click "Create New Resume"
   - Select "Import from PDF"
   - Upload an existing resume PDF
   - Verify parsing works
   - Select a template
   - Download PDF

4. **AI Generation**
   - Click "Create New Resume"
   - Select "Generate with AI"
   - Provide job description and experience
   - Wait for AI to generate content
   - Select a template
   - Download PDF

### Phase 5: State Management (Zustand)

**Verify state persistence:**

1. Create/edit a resume
2. Make changes to:
   - Personal info
   - Summary
   - Experience entries
   - Education entries
   - Skills
3. Switch templates multiple times
4. Verify:
   - ✓ All changes persist
   - ✓ No data loss
   - ✓ No console errors
   - ✓ Smooth transitions

5. Save resume
6. Navigate away
7. Return to editor
8. Verify:
   - ✓ Resume loads correctly
   - ✓ All data intact
   - ✓ Template selection preserved
   - ✓ Theme color preserved

### Phase 6: Edge Cases

**Test with various data scenarios:**

1. **Minimal Data**
   - Only name and job title
   - No experience or education
   - Verify templates handle gracefully

2. **Maximum Data**
   - Very long name (30+ characters)
   - 10+ experience entries
   - 20+ skills
   - Multiple education entries
   - Long descriptions (500+ words)
   - Verify no overflow or layout breaks

3. **Special Characters**
   - Names with accents (José, François)
   - Symbols in descriptions
   - URLs with parameters
   - Email addresses
   - Phone numbers with various formats

4. **Empty Sections**
   - No skills
   - No projects
   - No summary
   - Verify sections hide appropriately

## Expected Results

### Web Preview
- ✅ All 8 templates render correctly
- ✅ Responsive to data changes
- ✅ Theme colors apply dynamically
- ✅ No layout breaks or overflow
- ✅ Smooth template switching
- ✅ A4 page format (210mm × 297mm)

### PDF Generation
- ✅ All 8 templates generate successfully
- ✅ Visual consistency with web preview
- ✅ Proper fonts (Helvetica, Times-Roman, Courier)
- ✅ Theme colors preserved
- ✅ Clickable links work
- ✅ Professional print quality
- ✅ Correct page size (A4)

### State Management
- ✅ No console errors
- ✅ Data persists across template changes
- ✅ Save/load works correctly
- ✅ No memory leaks
- ✅ Fast, responsive updates

## Common Issues & Solutions

### Issue: PDF doesn't match preview
**Solution:** Check PDF styles in `lib/resume-pdf-generator.tsx` - ensure they mirror the React component styles

### Issue: Template not rendering
**Solution:** Verify template is imported in `ResumePreview.tsx` and added to switch statement

### Issue: Theme color not applying
**Solution:** Check that `themeColor` prop is passed correctly and used in style objects

### Issue: Data not persisting
**Solution:** Verify Zustand store is being used correctly - check `useResumeStore()` calls

### Issue: PDF download fails
**Solution:** Check browser console for errors - may be related to `@react-pdf/renderer` version or data format

## Performance Benchmarks

**Expected performance:**
- Template switch: < 100ms
- PDF generation: < 2 seconds
- Save operation: < 500ms
- Load operation: < 1 second

## Browser Compatibility

**Test in:**
- ✓ Chrome/Edge (Chromium)
- ✓ Firefox
- ✓ Safari
- ✓ Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

**Verify:**
- ✓ Keyboard navigation works
- ✓ Screen reader compatibility
- ✓ Sufficient color contrast
- ✓ Focus indicators visible
- ✓ ARIA labels present

## Final Checklist

Before marking as complete:
- [ ] All 8 templates tested in web preview
- [ ] All 8 templates tested in PDF generation
- [ ] Visual consistency verified for each template
- [ ] Theme color customization works
- [ ] All 4 resume creation methods work
- [ ] State management stable (no errors)
- [ ] Edge cases handled gracefully
- [ ] Performance acceptable
- [ ] No console errors or warnings
- [ ] Documentation updated

## Reporting Issues

If you find inconsistencies:

1. **Screenshot both web preview and PDF**
2. **Note the template name**
3. **Describe the discrepancy**
4. **Include sample data used**
5. **Check browser console for errors**

Example issue report:
```
Template: Executive
Issue: Sidebar background color in PDF is lighter than web preview
Web preview: #2563eb with 15% opacity
PDF: Appears as #2563eb with ~5% opacity
Browser: Chrome 120
Data: Full resume with all sections
```
