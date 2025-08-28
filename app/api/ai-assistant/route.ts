import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Portfolio information for the AI assistant
    const portfolioInfo = {
      name: "Doreen Umutoniwase",
      role: "UI/UX Designer & Frontend Developer",
      location: "Kigali, Rwanda",
      email: "umutondoreen@gmail.com",
      phone: "+250 785 360 125",

      summary:
        "Innovative IT professional specializing in UI/UX design, frontend development, and digital inclusion initiatives. Skilled in creating accessible, mobile-first, and user-centered designs for diverse industries including agriculture, healthcare, education, and sports.",

      experience: [
        "UI/UX Expert at Endelevu Labs (Oct 2024 - Present)",
        "UI/UX Expert at Real Green Gold (Jul 2023 - Present)",
        "Community Impact Project Leader at These Numbers Have Faces (May 2022 - Present)",
        "IT Intern at Rwanda Broadcasting Agency (Mar 2024 - May 2024)",
        "Data Intern at Hence Technology (Jun 2023 - Aug 2023)",
        "Frontend Developer Intern at SheCanCode (Feb 2023 - Jun 2023)",
      ],

      projects: [
        "Kuza Sports - Dynamic sports platform interface",
        "Rwanda Avocados - Agricultural e-commerce platform",
        "CareConnect - Healthcare platform UI",
        "PillPilot - Medication management platform",
        "OFAB Rwanda - Agricultural biotechnology website",
        "AFS Rwanda - Global exchange program website",
      ],

      skills: [
        "UI/UX Design",
        "Figma",
        "React JS",
        "TypeScript",
        "HTML5/CSS3",
        "Tailwind CSS",
        "JavaScript",
        "Git/GitHub",
        "WordPress",
        "Accessibility Design",
        "Responsive Design",
        "User Research",
        "API Integration",
      ],

      achievements: [
        "Trained over 500 learners in digital skills",
        "Led community technology outreach programs",
        "Firstborn in a family of nine with strong leadership experience",
        "Multiple certifications in frontend development and cybersecurity",
      ],

      languages: ["Kinyarwanda (Native)", "English (Fluent)", "French (Conversational)", "Kiswahili (Conversational)"],

      education: "Bachelor of Science in Information Technology - University of Rwanda (2021-2025)",
    }

    // Simple keyword-based responses
    const lowerMessage = message.toLowerCase()
    let response = ""

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
      response = `Hello! I'm here to help you learn about Doreen Umutoniwase. She's a talented UI/UX Designer and Frontend Developer from Kigali, Rwanda. What would you like to know about her work, skills, or experience?`
    } else if (
      lowerMessage.includes("project") ||
      lowerMessage.includes("work") ||
      lowerMessage.includes("portfolio")
    ) {
      response = `Doreen has worked on several impressive projects including:

• **Kuza Sports** - A dynamic sports platform with event updates and fan engagement
• **Rwanda Avocados** - Agricultural e-commerce optimized for rural users  
• **CareConnect** - Healthcare platform focusing on accessibility
• **PillPilot** - Medication management platform built with React and TypeScript

Her work spans agriculture, healthcare, education, and sports, always with a focus on accessibility and user inclusion. Would you like to know more about any specific project?`
    } else if (lowerMessage.includes("skill") || lowerMessage.includes("technology") || lowerMessage.includes("tech")) {
      response = `Doreen has a diverse skill set including:

**Design:** UI/UX Design, Figma, Canva, Responsive Design, Accessibility Design, User Research

**Development:** React JS, TypeScript, JavaScript, HTML5/CSS3, Tailwind CSS, API Integration

**Tools:** Git/GitHub, WordPress, Trello, Adobe Illustrator

**Leadership:** Team Leadership, Communication, Project Management, Community Outreach

She's particularly strong in creating accessible, user-centered designs and has experience with both design and development aspects of projects.`
    } else if (
      lowerMessage.includes("experience") ||
      lowerMessage.includes("background") ||
      lowerMessage.includes("career")
    ) {
      response = `Doreen has extensive experience in UI/UX design and community impact:

• Currently working as UI/UX Expert at Endelevu Labs and Real Green Gold
• Community Impact Project Leader at These Numbers Have Faces (trained 500+ learners)
• Previous internships at Rwanda Broadcasting Agency, Hence Technology, and SheCanCode
• Strong leadership background as firstborn in a family of nine
• Active in youth leadership through various organizations

She's passionate about using technology for social good and creating inclusive digital experiences.`
    } else if (
      lowerMessage.includes("education") ||
      lowerMessage.includes("study") ||
      lowerMessage.includes("university")
    ) {
      response = `Doreen is currently pursuing a Bachelor of Science in Information Technology at the University of Rwanda (2021-2025). She also has several certifications including:

• Frontend Web Development Program - SheCanCode
• Bridge Program - Carnegie Mellon University Africa  
• Introduction to Cybersecurity - Cisco Networking Academy
• Leadership Development Program - These Numbers Have Faces

Her education combines formal academic training with practical certifications and hands-on experience.`
    } else if (
      lowerMessage.includes("contact") ||
      lowerMessage.includes("reach") ||
      lowerMessage.includes("hire") ||
      lowerMessage.includes("email")
    ) {
      response = `You can reach Doreen through:

📧 **Email:** umutondoreen@gmail.com
📱 **Phone:** +250 785 360 125
📍 **Location:** Kigali, Rwanda
💼 **LinkedIn:** linkedin.com/in/umutoniwase-doreen-bb2727269
🐙 **GitHub:** github.com/Rutikanga3

She's always excited to discuss new projects, creative opportunities, or ways to make technology more accessible. Feel free to use the contact form on this website or reach out directly!`
    } else if (lowerMessage.includes("language") || lowerMessage.includes("speak")) {
      response = `Doreen is multilingual and speaks:

• **Kinyarwanda** - Native
• **English** - Fluent  
• **French** - Conversational
• **Kiswahili** - Conversational

This multilingual ability enables her to work effectively with diverse teams and create inclusive designs for global audiences.`
    } else if (
      lowerMessage.includes("community") ||
      lowerMessage.includes("impact") ||
      lowerMessage.includes("social")
    ) {
      response = `Doreen is deeply committed to community impact and social good:

• Trained over 500 learners in digital skills through These Numbers Have Faces
• Led IT and leadership training for students at all levels
• Assisted children with disabilities in safe school transport
• Delivered computer literacy to underserved children
• Active in youth leadership organizations

She believes technology should be a force for good, creating solutions that are inclusive and empowering for all users.`
    } else if (
      lowerMessage.includes("accessibility") ||
      lowerMessage.includes("inclusive") ||
      lowerMessage.includes("inclusion")
    ) {
      response = `Accessibility and inclusion are core to Doreen's work philosophy:

• Specializes in creating accessible, mobile-first designs
• Focuses on user-centered design for diverse communities
• Experience designing for rural users with limited connectivity
• Committed to creating inclusive digital experiences
• Works on projects that bridge the digital divide

Her approach ensures that technology serves everyone, regardless of their background or abilities.`
    } else {
      response = `I'd be happy to help you learn more about Doreen! You can ask me about:

• Her projects and portfolio work
• Technical skills and expertise  
• Professional experience and background
• Education and certifications
• Community impact and leadership
• How to contact her for opportunities

What specific aspect would you like to know more about?`
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error("AI Assistant error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
