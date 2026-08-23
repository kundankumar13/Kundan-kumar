import { PERSONAL_INFO, SKILLS_DATA, PROJECTS_DATA, EDUCATION_TIMELINE } from '../data/portfolioData';

/**
 * Generates and triggers instant download or printable version of Kundan Kumar's Resume
 */
export const downloadResumeDocument = () => {
  const resumeHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${PERSONAL_INFO.name} - Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      color: #0f172a;
      background: #ffffff;
      line-height: 1.5;
      padding: 30px;
    }
    
    .container {
      max-width: 800px;
      margin: 0 auto;
    }
    
    header {
      border-bottom: 2px solid #0891b2;
      padding-bottom: 16px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    
    h1 {
      font-size: 26px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
    
    .subtitle {
      font-size: 14px;
      font-weight: 600;
      color: #0891b2;
      font-family: 'JetBrains Mono', monospace;
      margin-top: 2px;
    }
    
    .contact-info {
      font-size: 12px;
      color: #475569;
      margin-top: 6px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    
    .section {
      margin-bottom: 20px;
    }
    
    .section-title {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #0891b2;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .summary-text {
      font-size: 13px;
      color: #334155;
      line-height: 1.6;
    }
    
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    
    .item {
      margin-bottom: 10px;
    }
    
    .item-header {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 700;
      color: #1e293b;
    }
    
    .item-sub {
      font-size: 12px;
      color: #64748b;
      font-family: 'JetBrains Mono', monospace;
      margin-bottom: 3px;
    }
    
    .item-desc {
      font-size: 12px;
      color: #475569;
    }
    
    .skills-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    
    .pill {
      font-size: 11px;
      font-weight: 600;
      background: #f1f5f9;
      color: #0f172a;
      border: 1px solid #cbd5e1;
      padding: 3px 8px;
      border-radius: 6px;
    }
    
    @media print {
      body {
        padding: 0;
      }
      .no-print {
        display: none !important;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="no-print" style="margin-bottom: 20px; display: flex; gap: 10px; justify-content: flex-end;">
      <button onclick="window.print()" style="background: #0891b2; color: white; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer;">
        Save as PDF / Print
      </button>
      <button onclick="window.close()" style="background: #e2e8f0; color: #334155; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer;">
        Close
      </button>
    </div>

    <header>
      <div>
        <h1>${PERSONAL_INFO.name}</h1>
        <div class="subtitle">${PERSONAL_INFO.role} • ${PERSONAL_INFO.studentStatus}</div>
        <div class="contact-info">
          <span>📧 ${PERSONAL_INFO.email}</span>
          <span>📍 ${PERSONAL_INFO.location}</span>
          <span>🏛️ ${PERSONAL_INFO.college}</span>
        </div>
      </div>
    </header>

    <div class="section">
      <div class="section-title">Professional Summary</div>
      <p class="summary-text">${PERSONAL_INFO.aboutSummary}</p>
    </div>

    <div class="section">
      <div class="section-title">Technical Skills & Expertise</div>
      <div class="skills-pills">
        ${SKILLS_DATA.map((s) => `<span class="pill">${s.name} (${s.level}%)</span>`).join('')}
      </div>
    </div>

    <div class="section">
      <div class="section-title">Education & Academic Journey</div>
      ${EDUCATION_TIMELINE.map(
        (e) => `
        <div class="item">
          <div class="item-header">
            <span>${e.title} - ${e.institution}</span>
            <span style="font-size: 11px; color: #0891b2;">${e.period}</span>
          </div>
          <div class="item-sub">${e.badge} • ${e.status}</div>
          <div class="item-desc">${e.description}</div>
        </div>
      `
      ).join('')}
    </div>

    <div class="section">
      <div class="section-title">Key Projects & Implementations</div>
      ${PROJECTS_DATA.map(
        (p) => `
        <div class="item">
          <div class="item-header">
            <span>${p.title}</span>
            <span style="font-size: 11px; color: #64748b;">${p.tags.join(', ')}</span>
          </div>
          <div class="item-sub">${p.subtitle}</div>
          <div class="item-desc">${p.description}</div>
        </div>
      `
      ).join('')}
    </div>
  </div>

  <script>
    window.onload = function() {
      // Prompt auto-print if requested
      // window.print();
    };
  </script>
</body>
</html>
  `;

  // Create downloadable file blob
  const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  // Open in printable popup window or trigger download
  const printWindow = window.open(url, '_blank');
  if (printWindow) {
    printWindow.focus();
  } else {
    // Fallback: direct download link
    const a = document.createElement('a');
    a.href = url;
    a.download = `${PERSONAL_INFO.name.replace(/\s+/g, '_')}_Resume.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
};
