import { jsPDF } from 'jspdf';
import { PERSONAL_INFO, SKILLS_DATA, PROJECTS_DATA, EDUCATION_TIMELINE } from '../data/portfolioData';

/**
 * Generates and downloads a clean, professional, ATS-friendly PDF Resume for Kundan Kumar
 */
export const downloadResumePDF = async () => {
  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 14;
    const contentWidth = pageWidth - margin * 2;
    let y = 16;

    const checkPageBreak = (neededHeight: number) => {
      if (y + neededHeight > pageHeight - 14) {
        doc.addPage();
        y = 16;
      }
    };

    // --- Header Section ---
    // Background accent bar
    doc.setFillColor(14, 116, 144); // Cyan-700
    doc.rect(margin, y, contentWidth, 2, 'F');
    y += 7;

    // Candidate Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42); // Slate-900
    doc.text(PERSONAL_INFO.name, margin, y);
    y += 6;

    // Subtitle / Designation
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(8, 145, 178); // Cyan-600
    doc.text(`${PERSONAL_INFO.role}  |  ${PERSONAL_INFO.studentStatus}`, margin, y);
    y += 5.5;

    // Contact Information row
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105); // Slate-600
    const contactLine = `Email: ${PERSONAL_INFO.email}   •   Location: ${PERSONAL_INFO.location}   •   College: ${PERSONAL_INFO.college}`;
    doc.text(contactLine, margin, y);
    y += 6;

    // Divider
    doc.setDrawColor(226, 232, 240); // Slate-200
    doc.setLineWidth(0.4);
    doc.line(margin, y, margin + contentWidth, y);
    y += 6;

    // Helper: Draw Section Header
    const drawSectionHeader = (title: string) => {
      checkPageBreak(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(14, 116, 144); // Cyan-700
      doc.text(title.toUpperCase(), margin, y);
      
      // Underline
      doc.setDrawColor(14, 116, 144);
      doc.setLineWidth(0.5);
      doc.line(margin, y + 1.5, margin + contentWidth, y + 1.5);
      y += 6;
    };

    // --- Section 1: Professional Summary ---
    drawSectionHeader('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85); // Slate-700
    const summaryLines = doc.splitTextToSize(
      `${PERSONAL_INFO.bio} Passionate about building modular front-end experiences, optimizing algorithms in C & Python, and utilizing advanced AI prompt engineering architectures for rapid software development.`,
      contentWidth
    );
    doc.text(summaryLines, margin, y);
    y += summaryLines.length * 4.8 + 3;

    // --- Section 2: Education & Academic Record ---
    drawSectionHeader('Education & Academic Record');
    EDUCATION_TIMELINE.slice(0, 2).forEach((edu) => {
      checkPageBreak(26);
      // Degree & Institution
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(edu.title, margin, y);

      // Period on right
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(8, 145, 178);
      doc.text(edu.period, margin + contentWidth, y, { align: 'right' });
      y += 4.5;

      // University / Subtitle & Score
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(14, 116, 144);
      const scoreStr = edu.score ? `  [${edu.score}]` : '';
      doc.text(`${edu.institution}${scoreStr}`, margin, y);
      y += 4.2;

      // Semester Scores breakdown if available
      if (edu.semesterScores) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(71, 85, 105);
        const scoresText = `Semester Breakdown: Sem I: 8.5 CGPA (Distinction)  •  Sem II: 8.8 CGPA (Distinction)  •  Sem III: 2nd Year (In Progress)`;
        doc.text(scoresText, margin, y);
        y += 4.2;
      }

      // Key Coursework if available
      if (edu.coursework) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(30, 41, 59);
        doc.text('Key Coursework: ', margin, y);
        const cwLabelWidth = doc.getTextWidth('Key Coursework: ');

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.3);
        doc.setTextColor(71, 85, 105);
        const cwLine = doc.splitTextToSize(
          'Data Structures & Algorithms, Database Management Systems (DBMS & SQL), Core Java & OOP, Operating Systems (OS), Computer Architecture, Web Technologies',
          contentWidth - cwLabelWidth
        );
        doc.text(cwLine, margin + cwLabelWidth, y);
        y += cwLine.length * 4.0;
      }

      // Description / Coursework
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      const eduLines = doc.splitTextToSize(edu.description, contentWidth);
      doc.text(eduLines, margin, y);
      y += eduLines.length * 4.2 + 2.5;
    });

    // --- Section 3: Technical Skills ---
    drawSectionHeader('Technical Competencies');
    checkPageBreak(24);

    const skillCategories = [
      { cat: 'Programming Languages', items: 'C (Core & Algorithms), Python (OOP, Scripting), JavaScript (ES6+), TypeScript' },
      { cat: 'Web Development & UI', items: 'HTML5, CSS3, Tailwind CSS, React.js, Responsive Design, Flexbox/Grid' },
      { cat: 'AI & Automation', items: 'Prompt Engineering, Chain-of-Thought Workflows, Gemini API, LLM Tool Integration' },
      { cat: 'Tools & Environments', items: 'Git & GitHub, VS Code, Linux CLI, Chrome DevTools, Vite, Canvas 2D' },
    ];

    skillCategories.forEach((sc) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(`•  ${sc.cat}: `, margin + 2, y);

      const catWidth = doc.getTextWidth(`•  ${sc.cat}: `);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(71, 85, 105);

      const itemLines = doc.splitTextToSize(sc.items, contentWidth - catWidth - 2);
      doc.text(itemLines, margin + 2 + catWidth, y);
      y += itemLines.length * 4.2 + 1.5;
    });
    y += 2;

    // --- Section 4: Featured Projects ---
    drawSectionHeader('Featured Technical Projects');
    PROJECTS_DATA.slice(0, 3).forEach((proj) => {
      checkPageBreak(22);

      // Project Title & Tagline
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(proj.title, margin, y);

      // Technologies used on right
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(8, 145, 178);
      const tagsStr = proj.tags.join(', ');
      doc.text(tagsStr, margin + contentWidth, y, { align: 'right' });
      y += 4.5;

      // Project Description
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(51, 65, 85);
      const projDesc = doc.splitTextToSize(proj.description, contentWidth);
      doc.text(projDesc, margin, y);
      y += projDesc.length * 4.2 + 1;

      // Bullet Highlights
      proj.highlights.forEach((hl) => {
        checkPageBreak(8);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.3);
        doc.setTextColor(71, 85, 105);
        const hlLines = doc.splitTextToSize(`- ${hl}`, contentWidth - 4);
        doc.text(hlLines, margin + 3, y);
        y += hlLines.length * 3.8;
      });
      y += 3;
    });

    // Save & Trigger instant download
    const fileName = `${PERSONAL_INFO.name.replace(/\s+/g, '_')}_Resume_ATS.pdf`;
    doc.save(fileName);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    // Fallback: window print
    window.print();
    return false;
  }
};
