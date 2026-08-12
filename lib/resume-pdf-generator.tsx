// lib/resume/pdf-generator.ts
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
  Link,
  Image,
} from "@react-pdf/renderer";
import { Resume, ResumeTemplate } from "@prisma/client";

interface ResumeWithTemplate extends Resume {
  template?: ResumeTemplate | null;
}

// Common styles
const commonStyles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
    fontFamily: "Helvetica",
    backgroundColor: "#ffffff",
    color: "#334155",
  },
  link: {
    textDecoration: "none",
    color: "inherit",
  },
});

// Modern Template Styles
const createModernStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, fontFamily: "Helvetica" },
    header: {
      marginBottom: 20,
      paddingBottom: 20,
    },
    name: {
      fontSize: 28,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      marginBottom: 4,
    },
    jobTitle: {
      fontSize: 14,
      fontWeight: "medium",
      color: "#64748b",
      marginBottom: 12,
    },
    contactRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      fontSize: 9,
      color: "#475569",
    },
    contactRowItem: {
      marginRight: 12,
      marginBottom: 2,
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      marginBottom: 10,
      marginTop: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    summaryContainer: {
      backgroundColor: "#f8fafc",
      padding: 10,
      borderRadius: 4,
      marginBottom: 20,
    },
    mainContainer: {
      flexDirection: "row",
    },
    mainContainerGap: {
      width: 20,
    },
    leftColumn: {
      flex: 2,
    },
    rightColumn: {
      flex: 1,
    },
    experienceItem: {
      marginBottom: 12,
    },
    expHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 2,
      alignItems: "baseline",
    },
    companyName: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1e293b",
    },
    position: {
      fontSize: 12,
      fontWeight: "bold",
      color: "#334155",
    },
    date: {
      fontSize: 9,
      color: "#64748b",
      backgroundColor: "#f1f5f9",
      paddingHorizontal: 4,
      paddingVertical: 1,
      borderRadius: 2,
    },
    location: {
      fontSize: 9,
      color: "#64748b",
      marginBottom: 2,
    },
    description: {
      fontSize: 10,
      lineHeight: 1.5,
      color: "#334155",
    },
    skillBadge: {
      backgroundColor: "#f1f5f9",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4,
      marginBottom: 4,
      marginRight: 4,
      fontSize: 9,
      color: "#334155",
    },
    skillsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
  });

// Professional Template Styles
const createProfessionalStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, fontFamily: "Times-Roman" },
    header: {
      borderBottomWidth: 2,
      borderBottomColor: themeColor,
      paddingBottom: 15,
      marginBottom: 20,
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      marginBottom: 4,
    },
    jobTitle: {
      fontSize: 14,
      color: "#475569",
      marginBottom: 8,
    },
    contactRow: {
      flexDirection: "row",
      fontSize: 9,
      color: "#475569",
    },
    section: {
      marginBottom: 15,
    },
    sectionTitle: {
      fontSize: 11,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      borderBottomWidth: 1,
      borderBottomColor: `${themeColor}40`,
      paddingBottom: 2,
      marginBottom: 8,
      letterSpacing: 1,
    },
    experienceItem: {
      marginBottom: 10,
    },
    expHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 1,
    },
    position: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1e293b",
    },
    companyLine: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 2,
    },
    company: {
      fontSize: 10,
      fontStyle: "italic",
      color: "#334155",
    },
    date: {
      fontSize: 9,
      color: "#64748b",
    },
    description: {
      fontSize: 10,
      lineHeight: 1.4,
      color: "#334155",
    },
    skillItem: {
      fontSize: 10,
      color: "#334155",
      marginRight: 10,
    },
    skillsRow: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
  });

// Minimalist Template Styles
const createMinimalistStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, fontFamily: "Helvetica" },
    header: {
      alignItems: "center",
      marginBottom: 25,
    },
    name: {
      fontSize: 22,
      fontWeight: "bold",
      color: "#1e293b",
      marginBottom: 4,
      letterSpacing: 1,
    },
    jobTitle: {
      fontSize: 12,
      color: themeColor,
      textTransform: "uppercase",
      marginBottom: 8,
      letterSpacing: 1,
    },
    contactRow: {
      flexDirection: "row",
      fontSize: 9,
      color: "#64748b",
    },
    section: {
      marginBottom: 18,
    },
    sectionTitle: {
      fontSize: 10,
      fontWeight: "bold",
      color: "#1e293b",
      textTransform: "uppercase",
      marginBottom: 8,
      letterSpacing: 1,
    },
    experienceItem: {
      marginBottom: 12,
      paddingLeft: 8,
      borderLeftWidth: 1,
      borderLeftColor: themeColor,
    },
    position: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1e293b",
    },
    company: {
      fontSize: 10,
      color: "#475569",
      marginBottom: 2,
    },
    date: {
      fontSize: 9,
      color: "#94a3b8",
      marginBottom: 4,
    },
    description: {
      fontSize: 10,
      lineHeight: 1.5,
      color: "#334155",
    },
  });

// Executive Template Styles
const createExecutiveStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, flexDirection: "row", padding: 0 },
    sidebar: {
      width: "35%",
      backgroundColor: `${themeColor}15`,
      padding: 30,
      height: "100%",
    },
    main: {
      width: "65%",
      padding: 30,
    },
    profileCircle: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: themeColor,
      alignSelf: "center",
      marginBottom: 20,
      justifyContent: "center",
      alignItems: "center",
    },
    initial: {
      color: "white",
      fontSize: 40,
      fontWeight: "bold",
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      color: themeColor,
      textAlign: "center",
      marginBottom: 5,
    },
    jobTitle: {
      fontSize: 12,
      color: themeColor,
      textAlign: "center",
      marginBottom: 20,
    },
    sidebarSection: {
      marginBottom: 20,
    },
    sidebarTitle: {
      fontSize: 10,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      marginBottom: 10,
    },
    contactItem: {
      fontSize: 9,
      marginBottom: 5,
      color: "#334155",
    },
    mainSection: {
      marginBottom: 20,
    },
    mainTitle: {
      fontSize: 14,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      borderBottomWidth: 2,
      borderBottomColor: themeColor,
      paddingBottom: 5,
      marginBottom: 15,
    },
    expItem: {
      marginBottom: 15,
    },
    expHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 2,
    },
    position: {
      fontSize: 12,
      fontWeight: "bold",
      color: "#1e293b",
    },
    company: {
      fontSize: 10,
      fontWeight: "bold",
      color: "#475569",
    },
    date: {
      fontSize: 9,
      color: "#64748b",
    },
    description: {
      fontSize: 10,
      lineHeight: 1.5,
      color: "#334155",
      marginTop: 4,
    },
  });

// Creative Template Styles
const createCreativeStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, flexDirection: "row", padding: 0 },
    sidebar: {
      width: "35%",
      backgroundColor: themeColor,
      padding: 30,
      height: "100%",
      color: "white",
    },
    main: {
      width: "65%",
      padding: 30,
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      color: "white",
      textAlign: "center",
      marginBottom: 5,
    },
    jobTitle: {
      fontSize: 12,
      color: "rgba(255,255,255,0.8)",
      textAlign: "center",
      marginBottom: 20,
      textTransform: "uppercase",
      letterSpacing: 2,
    },
    sidebarTitle: {
      fontSize: 12,
      fontWeight: "bold",
      color: "white",
      textTransform: "uppercase",
      borderBottomWidth: 1,
      borderBottomColor: "rgba(255,255,255,0.3)",
      paddingBottom: 5,
      marginBottom: 10,
      marginTop: 20,
    },
    contactItem: {
      fontSize: 9,
      marginBottom: 8,
      color: "white",
    },
    skillItem: {
      fontSize: 9,
      marginBottom: 4,
      backgroundColor: "rgba(255,255,255,0.2)",
      padding: 4,
      borderRadius: 4,
      textAlign: "center",
      color: "white",
    },
    mainTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      marginBottom: 15,
      flexDirection: "row",
      alignItems: "center",
    },
    expItem: {
      marginBottom: 20,
    },
    position: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#1e293b",
    },
    dateBadge: {
      backgroundColor: "#f1f5f9",
      padding: "2 6",
      borderRadius: 10,
      fontSize: 8,
      color: "#64748b",
      alignSelf: "flex-start",
      marginTop: 2,
      marginBottom: 4,
    },
    company: {
      fontSize: 10,
      fontWeight: "bold",
      color: "#94a3b8",
      textTransform: "uppercase",
      marginBottom: 4,
    },
    description: {
      fontSize: 10,
      lineHeight: 1.6,
      color: "#475569",
    },
  });

// Glass Template Styles
const createGlassStyles = (themeColor: string) =>
  StyleSheet.create({
    page: {
      ...commonStyles.page,
      backgroundColor: "#f8fafc",
      padding: 0,
    },
    headerBg: {
      height: 150,
      backgroundColor: themeColor,
    },
    contentContainer: {
      padding: 30,
      marginTop: -100,
    },
    headerCard: {
      backgroundColor: "rgba(255,255,255,0.9)",
      padding: 20,
      borderRadius: 10,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.5)",
    },
    name: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#1e293b",
      marginBottom: 4,
    },
    jobTitle: {
      fontSize: 14,
      color: themeColor,
      marginBottom: 10,
    },
    contactRow: {
      flexDirection: "row",
      fontSize: 9,
      color: "#64748b",
    },
    mainGrid: {
      flexDirection: "row",
    },
    mainCol: {
      flex: 2,
    },
    sideCol: {
      flex: 1,
    },
    card: {
      backgroundColor: "rgba(255,255,255,0.7)",
      padding: 15,
      borderRadius: 8,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.5)",
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: "bold",
      color: themeColor,
      marginBottom: 10,
    },
    expItem: {
      marginBottom: 12,
      paddingLeft: 10,
      borderLeftWidth: 2,
      borderLeftColor: `${themeColor}40`,
    },
    position: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1e293b",
    },
    company: {
      fontSize: 10,
      color: "#64748b",
    },
    description: {
      fontSize: 10,
      color: "#334155",
      marginTop: 4,
      lineHeight: 1.4,
    },
    skillBadge: {
      fontSize: 9,
      backgroundColor: "white",
      padding: "4 8",
      borderRadius: 4,
      marginBottom: 4,
      borderWidth: 1,
      borderColor: "#e2e8f0",
      color: "#475569",
    },
  });

// Technical Template Styles
const createTechnicalStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, fontFamily: "Helvetica" },
    header: {
      borderBottomWidth: 2,
      borderBottomColor: themeColor,
      paddingBottom: 15,
      marginBottom: 20,
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      color: themeColor,
      marginBottom: 4,
    },
    jobTitle: {
      fontSize: 14,
      fontFamily: "Courier",
      color: "#475569",
      marginBottom: 8,
    },
    contactRow: {
      flexDirection: "row",
      fontSize: 9,
      fontFamily: "Courier",
      color: "#475569",
    },
    sectionTitle: {
      fontSize: 11,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      borderBottomWidth: 1,
      borderBottomColor: `${themeColor}40`,
      paddingBottom: 2,
      marginBottom: 8,
      fontFamily: "Courier",
    },
    skillBadge: {
      fontSize: 9,
      fontFamily: "Courier",
      backgroundColor: "#f1f5f9",
      padding: "2 6",
      borderRadius: 2,
      marginRight: 6,
      marginBottom: 4,
      borderWidth: 1,
      borderColor: "#e2e8f0",
      color: "#334155",
    },
    expHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 1,
    },
    position: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1e293b",
    },
    date: {
      fontSize: 9,
      fontFamily: "Courier",
      color: "#64748b",
    },
    company: {
      fontSize: 10,
      fontFamily: "Courier",
      color: "#475569",
      marginBottom: 2,
    },
    description: {
      fontSize: 10,
      lineHeight: 1.4,
      color: "#334155",
    },
  });

// Academic Template Styles
const createAcademicStyles = (themeColor: string) =>
  StyleSheet.create({
    page: { ...commonStyles.page, fontFamily: "Times-Roman" },
    header: {
      alignItems: "center",
      borderBottomWidth: 2,
      borderBottomColor: themeColor,
      paddingBottom: 20,
      marginBottom: 20,
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      color: themeColor,
      marginBottom: 4,
    },
    jobTitle: {
      fontSize: 14,
      fontStyle: "italic",
      color: "#334155",
      marginBottom: 10,
    },
    contactRow: {
      flexDirection: "row",
      justifyContent: "center",
      fontSize: 9,
      color: "#475569",
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: "bold",
      color: themeColor,
      textTransform: "uppercase",
      borderBottomWidth: 1,
      borderBottomColor: `${themeColor}40`,
      paddingBottom: 2,
      marginBottom: 10,
    },
    expHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 1,
    },
    position: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1e293b",
    },
    date: {
      fontSize: 9,
      fontStyle: "italic",
      color: "#64748b",
    },
    company: {
      fontSize: 10,
      fontStyle: "italic",
      color: "#475569",
      marginBottom: 2,
    },
    description: {
      fontSize: 10,
      lineHeight: 1.5,
      color: "#334155",
      textAlign: "justify",
    },
    skillItem: {
      fontSize: 10,
      color: "#334155",
      marginRight: 15,
    },
  });

export const ResumePDF = ({ resume }: { resume: ResumeWithTemplate }) => {
  const themeColor = resume.colorTheme || "#2563eb";
  const templateName = (resume.template?.name || "modern").toLowerCase();
  const templateId = (
    templateName.includes("executive") ? "executive" :
    templateName.includes("creative") ? "creative" :
    templateName.includes("professional") ? "professional" :
    templateName.includes("minimalist") ? "minimalist" :
    templateName.includes("glass") ? "glass" :
    templateName.includes("technical") ? "technical" :
    templateName.includes("academic") ? "academic" :
    "modern"
  ) as keyof typeof stylesMap;

  // Helper to get styles
  const getStyles = () => {
    switch (templateId) {
      case "professional":
        return createProfessionalStyles(themeColor);
      case "minimalist":
        return createMinimalistStyles(themeColor);
      case "executive":
        return createExecutiveStyles(themeColor);
      case "creative":
        return createCreativeStyles(themeColor);
      case "glass":
        return createGlassStyles(themeColor);
      case "technical":
        return createTechnicalStyles(themeColor);
      case "academic":
        return createAcademicStyles(themeColor);
      default:
        return createModernStyles(themeColor);
    }
  };

  const styles = getStyles();
  const stylesMap = {
    modern: true,
    professional: true,
    minimalist: true,
    executive: true,
    creative: true,
    glass: true,
    technical: true,
    academic: true,
  };

  const ContactInfo = ({ style }: { style?: any }) => (
    <View style={style}>
      {resume.email && (
        <Link src={`mailto:${resume.email}`} style={commonStyles.link}>
          <Text>{resume.email}</Text>
        </Link>
      )}
      {resume.phone && <Text>• {resume.phone}</Text>}
      {resume.location && <Text>• {resume.location}</Text>}
      {resume.linkedin && (
        <Link src={resume.linkedin} style={commonStyles.link}>
          <Text>• LinkedIn</Text>
        </Link>
      )}
      {resume.website && (
        <Link src={resume.website} style={commonStyles.link}>
          <Text>• Website</Text>
        </Link>
      )}
    </View>
  );

  // Executive Layout
  if (templateId === "executive") {
    const execStyles = styles as ReturnType<typeof createExecutiveStyles>;
    return (
      <Document>
        <Page size="A4" style={execStyles.page}>
          <View style={execStyles.sidebar}>
            <View style={execStyles.profileCircle}>
              <Text style={execStyles.initial}>
                {resume.fullName?.charAt(0) || "U"}
              </Text>
            </View>
            <Text style={execStyles.name}>{resume.fullName}</Text>
            <Text style={execStyles.jobTitle}>{resume.jobTitle}</Text>

            <View style={execStyles.sidebarSection}>
              <Text style={execStyles.sidebarTitle}>Contact</Text>
              {resume.email && (
                <Text style={execStyles.contactItem}>{resume.email}</Text>
              )}
              {resume.phone && (
                <Text style={execStyles.contactItem}>{resume.phone}</Text>
              )}
              {resume.location && (
                <Text style={execStyles.contactItem}>{resume.location}</Text>
              )}
              {resume.linkedin && (
                <Text style={execStyles.contactItem}>LinkedIn</Text>
              )}
            </View>

            <View style={execStyles.sidebarSection}>
              <Text style={execStyles.sidebarTitle}>Skills</Text>
              {(resume.skills as any[])?.map((skill, i) => (
                <Text key={i} style={execStyles.contactItem}>
                  • {typeof skill === "string" ? skill : skill.name}
                </Text>
              ))}
            </View>

            <View style={execStyles.sidebarSection}>
              <Text style={execStyles.sidebarTitle}>Education</Text>
              {(resume.educations as any[])?.map((edu, i) => (
                <View key={i} style={{ marginBottom: 8 }}>
                  <Text style={{ fontSize: 9, fontWeight: "bold" }}>
                    {edu.degree}
                  </Text>
                  <Text style={{ fontSize: 9 }}>{edu.school}</Text>
                  <Text style={{ fontSize: 8, color: "#64748b" }}>
                    {edu.startDate} - {edu.endDate}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={execStyles.main}>
            {resume.professionalSummary && (
              <View style={execStyles.mainSection}>
                <Text style={execStyles.mainTitle}>Professional Summary</Text>
                <Text style={execStyles.description}>
                  {resume.professionalSummary}
                </Text>
              </View>
            )}

            <View style={execStyles.mainSection}>
              <Text style={execStyles.mainTitle}>Experience</Text>
              {(resume.experiences as any[])?.map((exp, i) => (
                <View key={i} style={execStyles.expItem}>
                  <View style={execStyles.expHeader}>
                    <Text style={execStyles.position}>{exp.position}</Text>
                    <Text style={execStyles.date}>
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </Text>
                  </View>
                  <Text style={execStyles.company}>
                    {exp.company}, {exp.location}
                  </Text>
                  <Text style={execStyles.description}>{exp.description}</Text>
                </View>
              ))}
            </View>

            <View style={execStyles.mainSection}>
              <Text style={execStyles.mainTitle}>Projects</Text>
              {(resume.projects as any[])?.map((proj, i) => (
                <View key={i} style={execStyles.expItem}>
                  <Text style={execStyles.position}>{proj.name}</Text>
                  <Text style={execStyles.description}>{proj.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // Creative Layout
  if (templateId === "creative") {
    const creativeStyles = styles as ReturnType<typeof createCreativeStyles>;
    return (
      <Document>
        <Page size="A4" style={creativeStyles.page}>
          <View style={creativeStyles.sidebar}>
            <Text style={creativeStyles.name}>{resume.fullName}</Text>
            <Text style={creativeStyles.jobTitle}>{resume.jobTitle}</Text>

            <Text style={creativeStyles.sidebarTitle}>Contact</Text>
            {resume.email && (
              <Text style={creativeStyles.contactItem}>{resume.email}</Text>
            )}
            {resume.phone && (
              <Text style={creativeStyles.contactItem}>{resume.phone}</Text>
            )}
            {resume.location && (
              <Text style={creativeStyles.contactItem}>{resume.location}</Text>
            )}

            <Text style={creativeStyles.sidebarTitle}>Skills</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", }}>
              {(resume.skills as any[])?.map((skill, i) => (
                <Text key={i} style={creativeStyles.skillItem}>
                  {typeof skill === "string" ? skill : skill.name}
                </Text>
              ))}
            </View>

            <Text style={creativeStyles.sidebarTitle}>Education</Text>
            {(resume.educations as any[])?.map((edu, i) => (
              <View key={i} style={{ marginBottom: 10 }}>
                <Text
                  style={{ fontSize: 10, fontWeight: "bold", color: "white" }}
                >
                  {edu.school}
                </Text>
                <Text style={{ fontSize: 9, color: "rgba(255,255,255,0.8)" }}>
                  {edu.degree}
                </Text>
                <Text style={{ fontSize: 8, color: "rgba(255,255,255,0.6)" }}>
                  {edu.startDate} - {edu.endDate}
                </Text>
              </View>
            ))}
          </View>

          <View style={creativeStyles.main}>
            {resume.professionalSummary && (
              <View style={{ marginBottom: 20 }}>
                <Text style={creativeStyles.mainTitle}>Profile</Text>
                <Text style={creativeStyles.description}>
                  {resume.professionalSummary}
                </Text>
              </View>
            )}

            <View>
              <Text style={creativeStyles.mainTitle}>Experience</Text>
              {(resume.experiences as any[])?.map((exp, i) => (
                <View key={i} style={creativeStyles.expItem}>
                  <Text style={creativeStyles.position}>{exp.position}</Text>
                  <Text style={creativeStyles.dateBadge}>
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </Text>
                  <Text style={creativeStyles.company}>
                    {exp.company} | {exp.location}
                  </Text>
                  <Text style={creativeStyles.description}>
                    {exp.description}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // Glass Layout
  if (templateId === "glass") {
    const glassStyles = styles as ReturnType<typeof createGlassStyles>;
    return (
      <Document>
        <Page size="A4" style={glassStyles.page}>
          <View style={glassStyles.headerBg} />
          <View style={glassStyles.contentContainer}>
            <View style={glassStyles.headerCard}>
              <Text style={glassStyles.name}>{resume.fullName}</Text>
              <Text style={glassStyles.jobTitle}>{resume.jobTitle}</Text>
              <ContactInfo style={glassStyles.contactRow} />
            </View>

            <View style={glassStyles.mainGrid}>
              <View style={glassStyles.mainCol}>
                {resume.professionalSummary && (
                  <View style={glassStyles.card}>
                    <Text style={glassStyles.sectionTitle}>
                      Professional Summary
                    </Text>
                    <Text style={glassStyles.description}>
                      {resume.professionalSummary}
                    </Text>
                  </View>
                )}

                <View style={glassStyles.card}>
                  <Text style={glassStyles.sectionTitle}>Experience</Text>
                  {(resume.experiences as any[])?.map((exp, i) => (
                    <View key={i} style={glassStyles.expItem}>
                      <Text style={glassStyles.position}>{exp.position}</Text>
                      <Text style={glassStyles.company}>
                        {exp.company} • {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </Text>
                      <Text style={glassStyles.description}>
                        {exp.description}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={glassStyles.sideCol}>
                <View style={glassStyles.card}>
                  <Text style={glassStyles.sectionTitle}>Skills</Text>
                  <View
                    style={{ flexDirection: "row", flexWrap: "wrap", }}
                  >
                    {(resume.skills as any[])?.map((skill, i) => (
                      <Text key={i} style={glassStyles.skillBadge}>
                        {typeof skill === "string" ? skill : skill.name}
                      </Text>
                    ))}
                  </View>
                </View>

                <View style={glassStyles.card}>
                  <Text style={glassStyles.sectionTitle}>Education</Text>
                  {(resume.educations as any[])?.map((edu, i) => (
                    <View key={i} style={{ marginBottom: 10 }}>
                      <Text style={glassStyles.position}>{edu.school}</Text>
                      <Text style={glassStyles.company}>{edu.degree}</Text>
                      <Text style={{ fontSize: 9, color: "#94a3b8" }}>
                        {edu.startDate} - {edu.endDate}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // Technical Layout
  if (templateId === "technical") {
    const techStyles = styles as ReturnType<typeof createTechnicalStyles>;
    return (
      <Document>
        <Page size="A4" style={techStyles.page}>
          <View style={techStyles.header}>
            <Text style={techStyles.name}>{resume.fullName}</Text>
            <Text style={techStyles.jobTitle}>{resume.jobTitle}</Text>
            <ContactInfo style={techStyles.contactRow} />
          </View>

          {resume.professionalSummary && (
            <View style={{ marginBottom: 20 }}>
              <Text style={techStyles.sectionTitle}>Summary</Text>
              <Text style={techStyles.description}>
                {resume.professionalSummary}
              </Text>
            </View>
          )}

          {resume.skills && (resume.skills as any[]).length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={techStyles.sectionTitle}>Technical Skills</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {(resume.skills as any[]).map((skill, i) => (
                  <Text key={i} style={techStyles.skillBadge}>
                    {typeof skill === "string" ? skill : skill.name}
                  </Text>
                ))}
              </View>
            </View>
          )}

          {resume.experiences && (resume.experiences as any[]).length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={techStyles.sectionTitle}>Experience</Text>
              {(resume.experiences as any[]).map((exp, i) => (
                <View key={i} style={{ marginBottom: 15 }}>
                  <View style={techStyles.expHeader}>
                    <Text style={techStyles.position}>{exp.position}</Text>
                    <Text style={techStyles.date}>
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </Text>
                  </View>
                  <Text style={techStyles.company}>
                    {exp.company} | {exp.location}
                  </Text>
                  <Text style={techStyles.description}>{exp.description}</Text>
                </View>
              ))}
            </View>
          )}

          {resume.educations && (resume.educations as any[]).length > 0 && (
            <View>
              <Text style={techStyles.sectionTitle}>Education</Text>
              {(resume.educations as any[]).map((edu, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <View style={techStyles.expHeader}>
                    <Text style={techStyles.position}>{edu.school}</Text>
                    <Text style={techStyles.date}>
                      {edu.startDate} - {edu.endDate}
                    </Text>
                  </View>
                  <Text style={techStyles.description}>
                    {edu.degree} in {edu.field}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </Page>
      </Document>
    );
  }

  // Academic Layout
  if (templateId === "academic") {
    const academicStyles = styles as ReturnType<typeof createAcademicStyles>;
    return (
      <Document>
        <Page size="A4" style={academicStyles.page}>
          <View style={academicStyles.header}>
            <Text style={academicStyles.name}>{resume.fullName}</Text>
            <Text style={academicStyles.jobTitle}>{resume.jobTitle}</Text>
            <ContactInfo style={academicStyles.contactRow} />
          </View>

          {resume.professionalSummary && (
            <View style={{ marginBottom: 20 }}>
              <Text style={academicStyles.sectionTitle}>Research Summary</Text>
              <Text style={academicStyles.description}>
                {resume.professionalSummary}
              </Text>
            </View>
          )}

          {resume.educations && (resume.educations as any[]).length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={academicStyles.sectionTitle}>Education</Text>
              {(resume.educations as any[]).map((edu, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <View style={academicStyles.expHeader}>
                    <Text style={academicStyles.position}>{edu.school}</Text>
                    <Text style={academicStyles.date}>
                      {edu.startDate} - {edu.endDate}
                    </Text>
                  </View>
                  <Text style={academicStyles.position}>
                    {edu.degree} in {edu.field}
                  </Text>
                  <Text style={academicStyles.company}>{edu.location}</Text>
                </View>
              ))}
            </View>
          )}

          {resume.experiences && (resume.experiences as any[]).length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={academicStyles.sectionTitle}>
                Professional Experience
              </Text>
              {(resume.experiences as any[]).map((exp, i) => (
                <View key={i} style={{ marginBottom: 15 }}>
                  <View style={academicStyles.expHeader}>
                    <Text style={academicStyles.position}>{exp.position}</Text>
                    <Text style={academicStyles.date}>
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </Text>
                  </View>
                  <Text style={academicStyles.company}>
                    {exp.company}, {exp.location}
                  </Text>
                  <Text style={academicStyles.description}>
                    {exp.description}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {resume.skills && (resume.skills as any[]).length > 0 && (
            <View>
              <Text style={academicStyles.sectionTitle}>
                Skills & Expertise
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {(resume.skills as any[]).map((skill, i) => (
                  <Text key={i} style={academicStyles.skillItem}>
                    • {typeof skill === "string" ? skill : skill.name}
                  </Text>
                ))}
              </View>
            </View>
          )}
        </Page>
      </Document>
    );
  }

  // Modern & Default Layout
  const modernStyles = styles as ReturnType<typeof createModernStyles>;
  return (
    <Document>
      <Page size="A4" style={modernStyles.page}>
        <View style={modernStyles.header}>
          <Text style={modernStyles.name}>{resume.fullName}</Text>
          <Text style={modernStyles.jobTitle}>{resume.jobTitle}</Text>
          <ContactInfo style={modernStyles.contactRow} />
        </View>

        {resume.professionalSummary && (
          <View style={modernStyles.summaryContainer}>
            <Text style={modernStyles.sectionTitle}>Professional Summary</Text>
            <Text style={modernStyles.description}>
              {resume.professionalSummary}
            </Text>
          </View>
        )}

        <View style={modernStyles.mainContainer}>
          <View style={modernStyles.leftColumn}>
            {resume.experiences && (resume.experiences as any[]).length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={modernStyles.sectionTitle}>Experience</Text>
                {(resume.experiences as any[]).map((exp, i) => (
                  <View key={i} style={modernStyles.experienceItem}>
                    <View style={modernStyles.expHeader}>
                      <Text style={modernStyles.position}>{exp.position}</Text>
                      <Text style={modernStyles.date}>
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </Text>
                    </View>
                    <Text style={modernStyles.location}>
                      {exp.company}, {exp.location}
                    </Text>
                    <Text style={modernStyles.description}>
                      {exp.description}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {resume.educations && (resume.educations as any[]).length > 0 && (
              <View>
                <Text style={modernStyles.sectionTitle}>Education</Text>
                {(resume.educations as any[]).map((edu, i) => (
                  <View key={i} style={modernStyles.experienceItem}>
                    <View style={modernStyles.expHeader}>
                      <Text style={modernStyles.companyName}>{edu.school}</Text>
                      <Text style={modernStyles.date}>
                        {edu.startDate} - {edu.endDate}
                      </Text>
                    </View>
                    <Text style={modernStyles.description}>
                      {edu.degree} in {edu.field}
                    </Text>
                    <Text style={modernStyles.location}>{edu.location}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          <View style={modernStyles.rightColumn}>
            {resume.skills && (resume.skills as any[]).length > 0 && (
              <View>
                <Text style={modernStyles.sectionTitle}>Skills</Text>
                <View style={modernStyles.skillsContainer}>
                  {(resume.skills as any[]).map((skill, i) => (
                    <Text key={i} style={modernStyles.skillBadge}>
                      {typeof skill === "string" ? skill : skill.name}
                    </Text>
                  ))}
                </View>
              </View>
            )}

            {resume.projects && (resume.projects as any[]).length > 0 && (
              <View style={{ marginTop: 20 }}>
                <Text style={modernStyles.sectionTitle}>Projects</Text>
                {(resume.projects as any[]).map((proj, i) => (
                  <View key={i} style={{ marginBottom: 8 }}>
                    <Text style={{ fontSize: 10, fontWeight: "bold" }}>
                      {proj.name}
                    </Text>
                    <Text style={modernStyles.description}>
                      {proj.description}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// Generate PDF buffer – use toBuffer for Node stability (was toBlob fragile)
// Added error handling and data sanitization for real-world robustness
export async function generateResumePDF(
  resume: ResumeWithTemplate
): Promise<Buffer> {
  try {
    // Sanitize potentially undefined arrays to avoid crashes
    const safeResume = {
      ...resume,
      experiences: Array.isArray(resume.experiences) ? resume.experiences : [],
      educations: Array.isArray(resume.educations) ? resume.educations : [],
      skills: Array.isArray(resume.skills) ? resume.skills : [],
      projects: Array.isArray(resume.projects) ? resume.projects : [],
      fullName: resume.fullName || "Your Name",
      jobTitle: resume.jobTitle || "",
      email: resume.email || "",
      phone: resume.phone || "",
      location: resume.location || "",
      professionalSummary: resume.professionalSummary || "",
    } as ResumeWithTemplate;

    // @react-pdf/renderer toBuffer is more stable in Node than toBlob
    const buffer = await pdf(<ResumePDF resume={safeResume} />).toBuffer();
    // pdf().toBuffer() can return Buffer or Uint8Array depending on version
    return Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer as any);
  } catch (err) {
    console.error("generateResumePDF failed:", err);
    // Fallback minimal PDF to avoid 500 – still returns something
    const fallbackResume = {
      ...resume,
      experiences: [],
      educations: [],
      skills: [],
      projects: [],
    } as ResumeWithTemplate;
    try {
      const buf = await pdf(<ResumePDF resume={fallbackResume} />).toBuffer();
      return Buffer.isBuffer(buf) ? buf : Buffer.from(buf as any);
    } catch (e2) {
      console.error("Fallback PDF also failed:", e2);
      throw err;
    }
  }
}
