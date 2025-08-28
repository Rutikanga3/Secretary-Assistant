"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, Globe, Heart } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: Users,
      title: "500+ Learners Trained",
      description: "Led digital literacy programs impacting communities across Rwanda",
    },
    {
      icon: Award,
      title: "Multiple Certifications",
      description: "Frontend Development, Cybersecurity, and Leadership programs",
    },
    {
      icon: Globe,
      title: "Multilingual",
      description: "Fluent in English, Kinyarwanda, French, and conversational Kiswahili",
    },
    {
      icon: Heart,
      title: "Community Impact",
      description: "Passionate about using technology for social good and inclusion",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm an innovative IT professional specializing in UI/UX design and frontend development, with a passion for
            creating accessible, user-centered digital experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed">
                As a UI/UX Designer and Frontend Developer based in Kigali, Rwanda, I bring a unique perspective to
                digital design through my experience working with diverse communities and industries. My work spans
                agriculture, healthcare, education, and sports platforms, always with a focus on accessibility and user
                inclusion.
              </p>
              <p className="text-foreground leading-relaxed">
                Beyond design, I'm deeply committed to community impact. As a Community Impact Project Leader with These
                Numbers Have Faces, I've trained over 500 learners in digital skills, helping bridge the digital divide
                in underserved communities.
              </p>
              <p className="text-foreground leading-relaxed">
                I believe technology should be a force for good, creating solutions that are not just functional but
                truly inclusive and empowering for all users.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">UI/UX Design</Badge>
              <Badge variant="secondary">Frontend Development</Badge>
              <Badge variant="secondary">React & TypeScript</Badge>
              <Badge variant="secondary">Accessibility</Badge>
              <Badge variant="secondary">Community Leadership</Badge>
              <Badge variant="secondary">Digital Inclusion</Badge>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <highlight.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                    <h3 className="font-heading font-semibold mb-2 text-sm">{highlight.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{highlight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
