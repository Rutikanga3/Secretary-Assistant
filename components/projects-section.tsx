"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const projects = [
    {
      title: "Kuza Sports",
      description:
        "Dynamic sports platform interface featuring event updates, player profiles, and fan engagement tools.",
      image: "/sports-platform-interface.png",
      category: "UI/UX Design",
      tools: ["Figma", "Canva", "Trello", "GitHub"],
      link: "https://kuzasports.com",
      featured: true,
    },
    {
      title: "Rwanda Avocados",
      description:
        "Agricultural e-commerce interface optimized for rural users, focusing on intuitive navigation and accessibility.",
      image: "/agricultural-ecommerce-interface.png",
      category: "UI/UX Design",
      tools: ["Figma", "Canva", "Trello"],
      link: "https://rwandaavocados.com",
      featured: true,
    },
    {
      title: "CareConnect",
      description:
        "Healthcare platform UI emphasizing accessibility, mobile-first design, and user-friendly navigation.",
      image: "/healthcare-platform-interface.png",
      category: "UI/UX Design",
      tools: ["Figma", "Canva", "Trello", "GitHub"],
      link: "https://careconnectdemoview.netlify.app",
      featured: true,
    },
    {
      title: "PillPilot",
      description:
        "User-friendly healthcare platform for managing medications with accessibility and seamless interactions.",
      image: "/medication-management-app.png",
      category: "Development",
      tools: ["React JS", "TypeScript", "Tailwind", "Node JS"],
      link: "https://pillpilot.vercel.app/",
      github: "https://github.com/Rutikanga3/pillpilot",
      featured: true,
    },
    {
      title: "OFAB Rwanda",
      description: "Accessible and brand-consistent layouts to promote agricultural biotechnology awareness.",
      image: "/agricultural-biotechnology-website.png",
      category: "UI/UX Design",
      tools: ["Figma", "Canva", "WordPress"],
      link: "https://ofabrwanda.rw",
      featured: false,
    },
    {
      title: "AFS Rwanda",
      description: "Inclusive and culturally sensitive layouts for a global exchange program website.",
      image: "/cultural-exchange-website.png",
      category: "UI/UX Design",
      tools: ["Figma", "Canva", "WordPress"],
      link: "https://afs-rwanda.org/",
      featured: false,
    },
  ]

  const categories = ["All", "UI/UX Design", "Development"]

  const filteredProjects =
    selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of my work in UI/UX design and frontend development, focusing on accessibility, user experience,
            and meaningful impact across various industries.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "ghost"}
                onClick={() => setSelectedCategory(category)}
                className="rounded-md"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                project.featured ? "ring-2 ring-primary/20" : ""
              }`}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {project.featured && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                )}
              </div>

              <CardHeader>
                <CardTitle className="font-heading text-xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-1">
                  {project.tools.map((tool, toolIndex) => (
                    <Badge key={toolIndex} variant="outline" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" asChild>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live
                    </a>
                  </Button>
                  {project.github && (
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
