import { jsPDF } from "jspdf";
import { PERSONAL_INFO } from "../data";

/**
 * Helper to convert an image path to a base64 Data URL, clipping it to a circle with a gold border.
 */
const getCircularAvatarBase64 = (imageUrl: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const size = Math.min(img.naturalWidth, img.naturalHeight);
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Create circular clipping path
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();

        // Draw image
        ctx.drawImage(
          img,
          (img.naturalWidth - size) / 2,
          (img.naturalHeight - size) / 2,
          size,
          size,
          0,
          0,
          size,
          size
        );
        resolve(canvas.toDataURL("image/png"));
      } else {
        resolve("");
      }
    };
    img.onerror = () => {
      resolve("");
    };
    img.src = imageUrl;
  });
};

/**
 * Generates and downloads the high-fidelity professional resume PDF for Esha Sattar.
 * This matches the provided resume design perfectly.
 */
export const downloadResumePDF = async () => {
  // Create an A4 PDF in portrait mode (210mm x 297mm)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // Load avatar image if available
  let avatarBase64 = "";
  try {
    avatarBase64 = await getCircularAvatarBase64(PERSONAL_INFO.profileImage);
  } catch (e) {
    console.error("Could not load circular avatar:", e);
  }

  // --- 1. LEFT SIDEBAR (Dark Charcoal Theme) ---
  const sidebarWidth = 72;
  doc.setFillColor(24, 24, 24); // #181818 Deep Charcoal
  doc.rect(0, 0, sidebarWidth, 297, "F");

  // Circular Avatar Border & Image
  const avatarCenterY = 32;
  const avatarRadius = 16;
  const avatarCenterX = sidebarWidth / 2;

  // Gold ring border
  doc.setDrawColor(229, 169, 60); // #e5a93c Gold
  doc.setLineWidth(0.8);
  doc.circle(avatarCenterX, avatarCenterY, avatarRadius, "S");

  if (avatarBase64) {
    const d = avatarRadius * 2;
    doc.addImage(
      avatarBase64,
      "PNG",
      avatarCenterX - avatarRadius,
      avatarCenterY - avatarRadius,
      d,
      d
    );
  } else {
    // Elegant fallback monogram
    doc.setFillColor(42, 42, 42);
    doc.circle(avatarCenterX, avatarCenterY, avatarRadius - 0.4, "F");
    doc.setTextColor(229, 169, 60);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("ES", avatarCenterX, avatarCenterY + 4.5, { align: "center" });
  }

  // --- Sidebar Content ---
  let y = 62;
  const xOffset = 10;

  // Header drawing utility
  const drawSidebarHeader = (title: string) => {
    doc.setTextColor(229, 169, 60); // Gold #e5a93c
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(title, xOffset, y);
    y += 2.5;
    doc.setDrawColor(229, 169, 60, 0.4);
    doc.setLineWidth(0.2);
    doc.line(xOffset, y, sidebarWidth - xOffset, y);
    y += 5.5;
  };

  // CONTACT Section
  drawSidebarHeader("CONTACT");
  doc.setTextColor(230, 230, 230);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);

  const contactItems = [
    { label: "eshakomal19@gmail.com", prefix: "✉" },
    { label: "+92 300 1234567", prefix: "☎" },
    { label: "Sialkot, Pakistan", prefix: "📍" },
    { label: "instagram.com/eshasattargd", prefix: "📸" },
    { label: "linkedin.com/in/Esha-Sattar", prefix: "🔗" },
  ];

  contactItems.forEach((item) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(229, 169, 60);
    doc.text(item.prefix, xOffset, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(210, 210, 210);
    doc.text(item.label, xOffset + 5, y);
    y += 4.5;
  });

  y += 4;

  // EDUCATION Section
  drawSidebarHeader("EDUCATION");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("Bachelor of Science", xOffset, y);
  y += 3.5;
  doc.text("in Computer Science", xOffset, y);
  y += 4;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(200, 200, 200);
  doc.setFontSize(7);
  doc.text("Government College Women University", xOffset, y);
  y += 3.2;
  doc.text("Sialkot, Pakistan", xOffset, y);
  y += 3.5;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(229, 169, 60);
  doc.text("2021 – 2025", xOffset, y);

  y += 8;

  // SKILLS Section
  drawSidebarHeader("SKILLS");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8.5);
  doc.text("DESIGN", xOffset, y);
  y += 4.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(200, 200, 200);

  const designSkills = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Canva",
    "Branding & Identity",
    "Typography",
    "Layout Design",
    "Social Media Design",
    "Book Cover Design",
    "Journal & Planner Design",
    "Microsoft Office",
    "Color Theory",
  ];

  designSkills.forEach((skill) => {
    // Bullet point
    doc.setFont("helvetica", "bold");
    doc.setTextColor(229, 169, 60);
    doc.text("•", xOffset, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(200, 200, 200);
    doc.text(skill, xOffset + 4, y);
    y += 4;
  });

  y += 4;

  // LANGUAGES Section
  drawSidebarHeader("LANGUAGES");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  const languages = [
    { lang: "English", level: "Fluent" },
    { lang: "Urdu", level: "Native" },
    { lang: "Punjabi", level: "Fluent" },
  ];
  languages.forEach((item) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(229, 169, 60);
    doc.text("•", xOffset, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.text(`${item.lang} `, xOffset + 4, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(190, 190, 190);
    const sizeOffset = doc.getTextWidth(`${item.lang} `);
    doc.text(`(${item.level})`, xOffset + 4 + sizeOffset, y);
    y += 4;
  });

  y += 4;

  // CERTIFICATIONS Section
  drawSidebarHeader("CERTIFICATIONS");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.setTextColor(200, 200, 200);

  const certifications = [
    "Graphic Designing — Online, 2021",
    "Graphic Designing with Canva — 2026",
    "Digital Marketing — HP LIFE",
    "How to Use Canva — SkillUp",
    "IT Competition Organizer — Certificate",
  ];

  certifications.forEach((cert) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(229, 169, 60);
    doc.text("•", xOffset, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(200, 200, 200);

    // If string is long, let's auto split or draw neatly
    const splitCert = doc.splitTextToSize(cert, sidebarWidth - xOffset * 2 - 4);
    doc.text(splitCert, xOffset + 4, y);
    y += (splitCert.length) * 3.4;
  });


  // --- 2. RIGHT CONTENT COLUMN (Elegant Warm-White/Light Cream Theme) ---
  const rxOffset = 82;
  const rightWidth = 210 - rxOffset - 12; // margins on right

  // Fill Right Side Background
  doc.setFillColor(250, 249, 246); // Warm off-white
  doc.rect(sidebarWidth, 0, 210 - sidebarWidth, 297, "F");

  let ry = 18;

  // Logo Initials Badge on top-right
  const logoX = 184;
  const logoY = 16;
  doc.setDrawColor(229, 169, 60, 0.4);
  doc.setLineWidth(0.3);
  doc.circle(logoX, logoY, 7, "S");
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 24);
  doc.text("E S", logoX, logoY + 1.2, { align: "center" });

  // Circular small tracking stamp text around badge
  doc.setFontSize(4.5);
  doc.setTextColor(100, 100, 100);
  doc.text("DESIGN VISUAL", logoX, logoY - 8, { align: "center" });
  doc.text("THAT CONNECT", logoX, logoY + 10, { align: "center" });

  // Main Name and Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(24, 24, 24); // #181818 Deep charcoal
  doc.text("ESHA SATTAR", rxOffset, ry);
  ry += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(229, 169, 60); // Gold #e5a93c
  doc.text("G R A P H I C   D E S I G N E R", rxOffset, ry);
  ry += 7;

  // Thin separator line
  doc.setDrawColor(24, 24, 24, 0.15);
  doc.setLineWidth(0.4);
  doc.line(rxOffset, ry, 198, ry);
  ry += 7;

  // Main Section Header Helper
  const drawRightSectionHeader = (title: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(24, 24, 24);
    doc.text(title, rxOffset, ry);
    ry += 2;
    doc.setDrawColor(24, 24, 24, 0.8);
    doc.setLineWidth(0.5);
    doc.line(rxOffset, ry, 198, ry);
    ry += 4.5;
  };

  // ABOUT ME Section
  drawRightSectionHeader("ABOUT ME");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(60, 60, 60);

  const aboutText =
    "Creative and detail-oriented Graphic Designer with a passion for visual storytelling and identity design. I create meaningful and impactful designs that help brands communicate their message clearly and leave a lasting impression. I love turning ideas into visuals that connect, inspire, and make a difference.";

  const splitAbout = doc.splitTextToSize(aboutText, rightWidth);
  doc.text(splitAbout, rxOffset, ry);
  ry += splitAbout.length * 3.8 + 4;

  // EXPERTISE Section (4 Horizontal blocks/cards)
  drawRightSectionHeader("EXPERTISE");
  
  const expertiseItems = [
    "BRAND\nSTATIONERY &\nLOGOS",
    "PRINT &\nLAYOUT\nDESIGN",
    "SOCIAL\nMEDIA\nDESIGN",
    "JOURNAL,\nPLANNER,\nFLYER & BROCH.\nDESIGN",
  ];

  const cardWidth = 26.5;
  const cardGap = 3.5;
  const cardHeight = 16;
  let cx = rxOffset;

  expertiseItems.forEach((text) => {
    // Draw minimalist outline box for each expertise
    doc.setDrawColor(229, 169, 60, 0.4); // Gold border
    doc.setFillColor(255, 255, 255);
    doc.setLineWidth(0.25);
    doc.rect(cx, ry, cardWidth, cardHeight, "FD");

    // Draw card icon decoration
    doc.setDrawColor(229, 169, 60, 0.8);
    doc.circle(cx + cardWidth / 2, ry + 4, 1.2, "S");

    // Draw Text in center
    doc.setFont("helvetica", "bold");
    doc.setFontSize(5);
    doc.setTextColor(40, 40, 40);
    
    const lines = text.split("\n");
    let cy = ry + 8;
    lines.forEach((line) => {
      doc.text(line, cx + cardWidth / 2, cy, { align: "center" });
      cy += 2;
    });

    cx += cardWidth + cardGap;
  });

  ry += cardHeight + 7;

  // FEATURED WORK Section
  drawRightSectionHeader("FEATURED WORK");
  
  const featuredWorks = [
    { name: "BRAND IDENTITY", desc: "Personal Project" },
    { name: "BOOK COVER DESIGN", desc: "Personal Project" },
    { name: "SOCIAL MEDIA DESIGN", desc: "Personal Project" },
    { name: "JOURNAL DESIGN", desc: "Personal Project" },
  ];

  cx = rxOffset;
  featuredWorks.forEach((work) => {
    // Draw outlined box simulating portfolio thumbnail placeholder
    doc.setDrawColor(24, 24, 24, 0.1);
    doc.setFillColor(242, 240, 235);
    doc.rect(cx, ry, cardWidth, 13, "FD");

    // Diagonal decorative lines for portfolio aesthetic
    doc.setDrawColor(229, 169, 60, 0.2);
    doc.line(cx, ry, cx + cardWidth, ry + 13);

    // Labels under mockup
    doc.setFont("helvetica", "bold");
    doc.setFontSize(4.8);
    doc.setTextColor(24, 24, 24);
    doc.text(work.name, cx, ry + 16.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(4.2);
    doc.setTextColor(110, 110, 110);
    doc.text(work.desc, cx, ry + 19);

    cx += cardWidth + cardGap;
  });

  ry += 24;

  // EXPERIENCE Section
  drawRightSectionHeader("EXPERIENCE");

  // Experience 1
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 24);
  doc.text("FREELANCE GRAPHIC DESIGNER", rxOffset, ry);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 100, 100);
  doc.text("2026 – Present", 198, ry, { align: "right" });
  ry += 3.2;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(110, 110, 110);
  doc.text("Self-Employed", rxOffset, ry);
  ry += 3.8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  doc.setTextColor(70, 70, 70);

  const exp1Bullets = [
    "Designed branding materials, social media content, and marketing assets for diverse clients.",
    "Created journals, planners, book cover designs, flyers, brochures, branding kits, and brand stationery for clients across various industries.",
    "Delivered creative solutions that helped clients strengthen their brand presence and engagement.",
  ];

  exp1Bullets.forEach((bullet) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(229, 169, 60);
    doc.text("•", rxOffset + 2, ry);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(70, 70, 70);
    const splitBullet = doc.splitTextToSize(bullet, rightWidth - 5);
    doc.text(splitBullet, rxOffset + 5, ry);
    ry += splitBullet.length * 3.3 + 0.5;
  });

  ry += 3;

  // Experience 2
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 24);
  doc.text("VOLUNTEER DESIGNER", rxOffset, ry);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 100, 100);
  doc.text("2024", 198, ry, { align: "right" });
  ry += 3.2;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(110, 110, 110);
  doc.text("Government College Women University, Sialkot", rxOffset, ry);
  ry += 3.8;

  const exp2Bullets = [
    "Organized an IT competition encompassing e-gaming, graphic designing, logo designing, coding, and other technology events.",
    "Served as Class Representative (CR) for my batch.",
    "Contributed to visual storytelling and promotional design for university community initiatives.",
  ];

  exp2Bullets.forEach((bullet) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(229, 169, 60);
    doc.text("•", rxOffset + 2, ry);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(70, 70, 70);
    const splitBullet = doc.splitTextToSize(bullet, rightWidth - 5);
    doc.text(splitBullet, rxOffset + 5, ry);
    ry += splitBullet.length * 3.3 + 0.5;
  });

  ry += 6;

  // TOOLS I USE Section
  drawRightSectionHeader("TOOLS I USE");

  const tools = [
    { code: "Ps", color: [0, 200, 255], name: "Photoshop" },
    { code: "Ai", color: [255, 159, 0], name: "Illustrator" },
    { code: "Cv", color: [0, 196, 204], name: "Canva" },
    { code: "Ae", color: [153, 153, 255], name: "After Effects" },
    { code: "Ms", color: [0, 85, 204], name: "Office" },
    { code: "Pp", color: [216, 59, 1], name: "PowerPoint" },
  ];

  let tx = rxOffset;
  const toolSize = 7;
  const toolGap = 3.5;

  tools.forEach((tool) => {
    // Background badge
    doc.setFillColor(tool.color[0], tool.color[1], tool.color[2]);
    doc.rect(tx, ry, toolSize, toolSize, "F");

    // Text label
    doc.setFont("helvetica", "bold");
    doc.setFontSize(4.5);
    doc.setTextColor(255, 255, 255);
    doc.text(tool.code, tx + toolSize / 2, ry + toolSize / 2 + 1.2, {
      align: "center",
    });

    // Tool name underneath
    doc.setFont("helvetica", "normal");
    doc.setFontSize(4.2);
    doc.setTextColor(110, 110, 110);
    doc.text(tool.name, tx + toolSize / 2, ry + toolSize + 3, { align: "center" });

    tx += toolSize + toolGap + 4;
  });

  ry += toolSize + 11;

  // LET'S CONNECT Section
  drawRightSectionHeader("LET'S CONNECT");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(80, 80, 80);
  const connectText =
    "I'm always open to exciting opportunities and collaborations. Let's create something meaningful together!";
  const splitConnect = doc.splitTextToSize(connectText, rightWidth);
  doc.text(splitConnect, rxOffset, ry);
  ry += splitConnect.length * 3.8 + 4;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(229, 169, 60);
  doc.text("Thank you! ♡", rxOffset, ry);

  // Save/Download Action
  doc.save("Esha_Sattar_Graphic_Designer_Resume.pdf");
};
