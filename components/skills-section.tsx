"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Code, Palette, Users, Wrench } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      icon: Palette,
      title: "Design Skills",
      skills: [
        { name: "UI/UX Design", level: 95 },
        { name: "Figma", level: 90 },
        { name: "Responsive Design", level: 92 },
        { name: "Accessibility", level: 88 },
        { name: "User Research", level: 85 },
      ],
    },
    {
      icon: Code,
      title: "Development",
      skills: [
        { name: "React JS", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "HTML5/CSS3", level: 92 },
        { name: "Tailwind CSS", level: 88 },
        { name: "JavaScript", level: 82 },
      ],
    },
    {
      icon: Wrench,
      title: "Tools & Technologies",
      skills: [
        { name: "Git/GitHub", level: 85 },
        { name: "WordPress", level: 80 },
        { name: "API Integration", level: 75 },
        { name: "Canva", level: 90 },
        { name: "Trello", level: 85 },
      ],
    },
    {
      icon: Users,
      title: "Leadership & Soft Skills",
      skills: [
        { name: "Team Leadership", level: 92 },
        { name: "Communication", level: 95 },
        { name: "Problem Solving", level: 90 },
        { name: "Project Management", level: 88 },
        { name: "Community Outreach", level: 95 },
      ],
    },
  ]

  const certifications = [
    "Frontend Web Development - SheCanCode",
    "Bridge Program - Carnegie Mellon University Africa",
    "Introduction to Cybersecurity - Cisco Networking Academy",
    "Leadership Development - These Numbers Have Faces",
  ]

  const languages = [
    { name: "Kinyarwanda", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "French", level: "Conversational" },
    { name: "Kiswahili", level: "Conversational" },
  ]

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical skills, design expertise, and leadership capabilities developed
            through hands-on experience and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading">
                  <category.icon className="w-6 h-6 text-primary" />
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Certifications */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Certifications & Education</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="mb-4">
                  <h4 className="font-semibold text-primary mb-2">Current Education</h4>
                  <p className="text-sm text-muted-foreground">
                    Bachelor of Science in Information Technology
                    <br />
                    University of Rwanda (2021 - 2025)
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-3">Certifications</h4>
                  <div className="space-y-2">
                    {certifications.map((cert, index) => (
                      <Badge key={index} variant="outline" className="block w-fit text-xs">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Languages */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {languages.map((language, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="font-medium">{language.name}</span>
                    <Badge variant={language.level === "Native" ? "default" : "secondary"}>{language.level}</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Multilingual communication enables me to work effectively with diverse teams and create inclusive
                  designs for global audiences.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
