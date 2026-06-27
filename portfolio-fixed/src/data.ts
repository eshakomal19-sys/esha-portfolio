import { Project } from './types';

// Image imports — Vite bundles these correctly for production builds
import heroImageFile from './assets/images/hero_bg_1782165478842.jpg';
import profileImageFile from './assets/images/Me.jpg';
import socialImageFile from './assets/images/Social.png';
import plannerOutImageFile from './assets/images/Planner out.png';
import plannerInImageFile from './assets/images/Planner in.png';
import iconSolarImageFile from './assets/images/icon_solar.png';
import brandingProject2ImageFile from './assets/images/branding_project_2_1782165611321.jpg';
import journalImageFile from './assets/images/Journal.png';
import booksImageFile from './assets/images/Books.png';

export const PERSONAL_INFO = {
  name: "Esha Sattar",
  title: "Independent Graphic Designer",
  subtitle: "Specializing in visual identities, premium print, & digital design",
  bio: "I design visuals that blend creativity, clarity, and impact. I’m Esha, a graphic designer focused on creating thoughtful and visually refined design experiences. From branding to digital content, I craft visuals that not only capture attention but also communicate purpose. \n\nMy work is driven by detail, storytelling, and the belief that strong design creates lasting impressions.\n\nBeyond Design\n. Coffee lover ☕\n. Book enthusiast 📚\n. Obsessed with aesthetics ✨\n. Always exploring new creative ideas 🎨",
  location: "Sialkot, Pakistan",
  email: "eshakomal19@gmail.com",
  phone: "+1 (555) 349-8821",
  resumeUrl: "#", // will provide a beautiful downloadable visual mockup during view, or actual trigger
  socials: {
    instagram: "https://www.instagram.com/eshasattargd/",
    linkedin: "https://www.linkedin.com/in/esha-sattar-68a2b32b1/",
  },
  skills: [
    "Branding",
    "Logo Design",
    "Brand Guidelines",
    "Typography",
    "Art Direction",
    "Adobe Illustrator",
    "Adobe Photoshop",
    "Canva",
    "Social Media Design",
    "Book Cover Page"
  ],
  heroImage: heroImageFile,
  profileImage: profileImageFile,
};

export const PROJECTS: Project[] = [
  {
    id: "laura-skincare",
    title: "Social Media Posts",
    category: "branding",
    tags: ["Visual Identity", "Skincare Campaign", "Typography"],
    imageUrl: socialImageFile,
    year: "2025",
    client: "Local Person",
    brief: "The skincare market is highly competitive, with brands constantly competing for customer attention through visually compelling marketing. The challenge was to create a premium social media post for a luxury serum brand that would immediately communicate sophistication, trust, and product value while standing out in a crowded digital space.\n\nThe design needed to:\n• Reflect a luxurious and high-end brand identity\n• Highlight the product’s premium ingredients and benefits\n• Build customer trust through elegant visual communication\n• Increase engagement and brand recall on social media platforms\n\nObjective:\nTo design a visually striking social media campaign for a luxury skincare serum that strengthens brand positioning and attracts the target audience through premium aesthetics and strategic visual storytelling.",
    process: [
      {
        title: "Research & Brand Understanding",
        description: "I started by studying luxury skincare branding trends, consumer preferences, and competitor marketing strategies. This helped identify key design elements commonly associated with premium skincare brands, such as minimalism, elegance, and refined visual hierarchy."
      },
      {
        title: "Concept Development",
        description: "The concept focused on creating a clean and sophisticated visual experience that highlights the serum as the hero product. The goal was to make the design feel luxurious, trustworthy, and aesthetically appealing.\n\nKey focus areas:\n• Premium visual appeal\n• Product-centered composition\n• Elegant typography\n• Clean and minimal layout"
      },
      {
        title: "Visual Direction",
        description: "A soft, luxurious aesthetic was chosen using neutral tones, subtle gradients, clean typography, and balanced spacing to create a premium brand feel.\n\nDesign elements included:\n• Luxury-inspired color palette\n• Clean and modern typography\n• Soft lighting and refined shadows\n• High-end product presentation"
      },
      {
        title: "Execution",
        description: "Using design tools and strategic layout composition, I created social media post designs optimized for digital engagement. The final visuals were designed to be both aesthetically strong and marketing-focused."
      }
    ],
    result: "A polished and high-end social media design that positions the skincare serum as a premium product while creating strong visual impact and audience engagement.",
    outcome: "The final design successfully captured the essence of a luxury skincare brand by combining elegance, clarity, and premium visual storytelling.\n\nThe campaign effectively:\n• Elevated brand perception\n• Enhanced product visibility\n• Communicated product value clearly\n• Created visually engaging content for social media",
    deliverables: [
      "Social Media Post Design",
      "Instagram Feed Creative",
      "Product Highlight Visual",
      "Marketing Campaign Visual Assets"
    ],
    specs: {
      role: "Graphic Designer",
      tools: "Adobe Photoshop, Canva, Adobe Illustrator",
      format: "Social Media Assets",
      pages: "Feed Designs",
      style: "Luxury, Minimalist, Elegant"
    }
  },
  {
    id: "solace-journal",
    title: "Planner",
    category: "print",
    tags: ["Planner Design", "Layout Systems", "Canva", "Book Design"],
    imageUrl: plannerOutImageFile,
    secondaryImageUrl: plannerInImageFile,
    year: "2025",
    client: "local person",
    brief: "Students and professionals struggle to stay organized with generic planners that lack visual appeal and functional design. The goal was to create a study planner that combines aesthetic beauty with practical functionality—making daily planning feel inspiring rather than overwhelming.\n\nThe brief called for a design that appeals to students and goal-oriented individuals who value both organization and aesthetics, with clear task sections, mood tracking, and a calming color palette that encourages consistent use.",
    process: [
      {
        title: "Color Palette Selection",
        description: "I chose a soft purple and pastel gradient to create a calming, dreamy aesthetic that reduces stress and promotes focus. The color scheme was carefully selected to appeal to students while maintaining a professional, clean look that works for any age group."
      },
      {
        title: "Layout Structure",
        description: "The planner features a clear hierarchy with dedicated sections for daily tasks, priorities, mood tracking, and weekly goals. Each element was strategically placed to guide the user's eye naturally from top to bottom, ensuring easy navigation and maximum usability."
      },
      {
        title: "Typography & Visual Elements",
        description: "I selected a friendly, readable font for the \"Study Planner\" title and paired it with clean sans-serif typography for functional text. Subtle decorative elements like clouds, stars, and moon icons add personality without cluttering the design, maintaining the balance between aesthetic appeal and functionality."
      },
      {
        title: "User Experience Focus",
        description: "Every design decision prioritized the user experience—from checkbox sizes that are easy to tick off, to color-coded mood trackers that make reflection quick and intuitive. The layout provides structure while leaving enough white space to prevent overwhelm."
      }
    ],
    result: "KEY FEATURES\n✓ Daily task list with priority markers\n✓ Mood tracking section\n✓ Weekly goals overview\n✓ Calming purple aesthetic\n✓ Clean, uncluttered layout\n✓ Printable and digital-friendly format",
    outcome: "The final design successfully balances aesthetics with functionality, creating a study planner that users are excited to use daily. The soft color palette and organized layout encourage consistent planning habits while the mood tracker adds a mindful element to daily routines."
  },
  {
    id: "aetheris-digital",
    title: "ICON Solar Energy",
    category: "branding",
    tags: ["Visual Identity", "Sustainability", "Brand Stationery"],
    imageUrl: iconSolarImageFile,
    year: "2025",
    client: "ICON Solar Energy",
    brief: "Design a complete brand identity system for a solar energy company that reflects innovation, sustainability, and trust. The goal was to create a cohesive visual identity that communicates professionalism while reinforcing the brand’s commitment to clean energy solutions.\n\nThe branding needed to maintain consistency across digital platforms, print materials, corporate stationery, and branded merchandise.",
    process: [
      {
        title: "Brand Discovery",
        description: "Understanding the company’s vision, values, target market, and industry positioning to establish a strong foundation for the visual identity."
      },
      {
        title: "Logo Development",
        description: "Creating a modern and memorable logo that represents renewable energy, progress, and reliability while ensuring scalability across multiple applications."
      },
      {
        title: "Visual Identity System",
        description: "Developing a cohesive color palette, typography system, and supporting visual elements that strengthen brand recognition."
      },
      {
        title: "Brand Application",
        description: "Applying the identity across stationery, corporate materials, merchandise, and digital assets to ensure consistency and professionalism."
      }
    ],
    result: "A refined and cohesive brand identity experience that reflects innovation, sustainability, and professionalism. Through strategic design decisions, the visual system delivers consistency, clarity, and strong brand recognition across all customer touchpoints.",
    outcome: "The redefined brand presence elevated ICON Solar Energy’s professional image and strengthened its position within the renewable energy sector. The cohesive identity system improved brand perception, reinforced customer trust, and established a strong, memorable presence across all touchpoints.",
    deliverables: [
      "Logo Design",
      "Primary logo, logo variations",
      "",
      "Brand Stationery",
      ". Letterhead",
      ". Invoice",
      ". Envelope",
      ". Business Card",
      ". Folder Design",
      "",
      "Corporate Assets",
      ". Email Signature",
      ". ID Card",
      ". Notepad / Notebook",
      "",
      "Brand Merchandise",
      ". Mug",
      ". Pen",
      ". Lanyard"
    ],
    projectDetails: {
      client: "ICON Solar Energy",
      industry: "Renewable Energy",
      services: "Brand Identity, Logo Design, Brand Stationery, Corporate Branding",
      tools: "Adobe Illustrator, Photoshop"
    }
  },
  {
    id: "nectar-honey",
    title: "Honey & Bloom",
    category: "branding",
    tags: ["Gourmet Branding", "Packaging", "Artisanal"],
    imageUrl: brandingProject2ImageFile,
    year: "2026",
    client: "Honey & Bloom",
    brief: "Create a warm, elegant, and premium brand identity for Honey & Bloom, a gourmet honey brand focused on natural purity, artisanal quality, and floral richness. The visual identity needed to communicate trust, organic authenticity, and luxury while appealing to modern consumers seeking premium, naturally sourced honey products.",
    process: [
      {
        title: "Brand Discovery & Market Research",
        description: "Researched premium honey packaging and organic food branding to understand consumer expectations. The focus was on identifying visual elements that communicate purity, warmth, and high-quality craftsmanship."
      },
      {
        title: "Visual Identity Development",
        description: "Developed a refined brand direction using soft earthy tones, elegant typography, and nature-inspired visuals. The bee symbol and floral elements were carefully integrated to represent both honey production and blooming natural origins."
      },
      {
        title: "Packaging & Brand Application",
        description: "Applied the identity across packaging and branding materials to ensure consistency, premium appeal, and strong shelf presence. Special attention was given to label balance, readability, and luxurious simplicity."
      }
    ],
    result: "A sophisticated and inviting brand identity that blends natural warmth with premium elegance. The final design features clean typography, organic visual elements, and a refined packaging system that highlights the purity and artisanal quality of Honey & Bloom.",
    outcome: "The completed brand identity established a memorable and premium market presence for Honey & Bloom. The cohesive visual system enhanced brand recognition, strengthened customer trust, and positioned the product as a high-quality luxury honey brand within the organic food market.",
    deliverables: [
      ". Logo Design",
      ". Brand Identity System",
      ". Packaging Design",
      ". Product Label Design",
      ". Mockup Presentation",
      ". Visual Brand Assets"
    ]
  },
  {
    id: "form-line-poster",
    title: "Journal",
    category: "print",
    tags: ["Journal Design", "Layout Systems", "Canva", "Book Design"],
    imageUrl: journalImageFile,
    year: "2025",
    client: "Local Person",
    brief: "Challenge: Create a journal that stands out in a saturated market by offering more than just blank pages—a design that feels like a calming, intentional experience.\n\nSolution: An earthy-toned journal with botanical illustrations and thoughtful layouts that encourage mindfulness, reflection, and connection with nature.\n\nTarget Audience: Mindful journalers, nature lovers, and anyone seeking a beautiful space for their thoughts.",
    process: [
      {
        title: "Color Palette Development",
        description: "I selected a warm, earthy color palette featuring sage green, terracotta, cream, and soft beige tones. These colors evoke feelings of calm, grounding, and connection to nature—creating an aesthetic that feels both timeless and contemporary. The neutral tones ensure the journal appeals to a wide audience while maintaining a sophisticated, organic feel."
      },
      {
        title: "Botanical Illustration Style",
        description: "Hand-drawn botanical elements—including wildflowers, leaves, and delicate line work—were incorporated throughout the design to bring nature into every page. The illustrations are intentionally subtle and organic, adding visual interest without overwhelming the journaling space. This creates a balance between decorative beauty and functional simplicity."
      },
      {
        title: "Layout & Typography",
        description: "The cover features clean, serif typography for \"Everyday Journal\" that feels classic and elegant. Interior pages include an \"About Me\" section with thoughtful prompts (mood tracking, favorite things, personal details) that encourage self-discovery. The layout uses geometric frames and botanical borders to create structure while maintaining an airy, breathable design."
      },
      {
        title: "Texture & Material Consideration",
        description: "The design was created with physical production in mind—earthy tones that would translate beautifully to recycled or textured paper, and a layout that works for both spiral-bound and perfect-bound formats. Every element was chosen to enhance the tactile, grounding experience of journaling by hand."
      }
    ],
    result: "KEY FEATURES\n✓ Earthy, botanical aesthetic with nature-inspired illustrations\n✓ Warm neutral color palette (sage, terracotta, cream, beige)\n✓ \"About Me\" section with mood tracking and personal prompts\n✓ Hand-drawn floral and leaf details throughout\n✓ Timeless, elegant typography\n✓ Designed for both digital and physical production\n✓ Suitable for spiral or perfect binding",
    outcome: "The final design successfully captures the essence of mindful journaling—a warm, inviting aesthetic that encourages users to slow down and reflect. The earthy color palette and botanical details create a timeless look that appeals to nature lovers and intentional living enthusiasts, while the thoughtful interior layouts provide structure for meaningful self-reflection.",
    specs: {
      role: "Graphic Designer",
      tools: "Canva, Adobe Illustrator",
      format: "Print-ready journal design",
      pages: "Cover + interior layouts",
      style: "Earthy, botanical, minimalist"
    }
  },
  {
    id: "mesa-collective",
    title: "Books Design",
    category: "print",
    tags: ["Book Design", "Print & Editorial", "Typography"],
    imageUrl: booksImageFile,
    year: "2025",
    client: "Local Person",
    brief: "Create a visually compelling book design that captures the essence of the story while establishing a strong emotional connection with readers. The design should reflect the book’s genre, tone, and narrative identity to stand out in a competitive market.",
    process: [
      {
        title: "Concept Development",
        description: "Researching the book’s themes, genre, target audience, and emotional tone to develop a strong visual direction that aligns with the story."
      },
      {
        title: "Typography & Layout",
        description: "Carefully selecting typography, composition, and layout to ensure visual harmony, readability, and a compelling overall design."
      },
      {
        title: "Visual Storytelling",
        description: "Using imagery, color palettes, and design elements strategically to communicate the book’s mood and create lasting visual impact."
      }
    ],
    result: "A thoughtfully designed book cover that balances creativity, storytelling, and market appeal—capturing attention while visually representing the essence of the book.",
    outcome: "The final design strengthened the book’s visual identity and enhanced its appeal to the target audience. By combining strong storytelling with strategic design, the book achieved a polished and memorable presence across both digital and print platforms."
  }
];
