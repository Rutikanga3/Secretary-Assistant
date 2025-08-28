"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Play } from "lucide-react"
import { useState } from "react"

export function HeroSection() {
  const [showVideo, setShowVideo] = useState(false)

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[url('/placeholder-c73mh.png')] opacity-5 bg-cover bg-center" />

      <div className="container mx-auto px-6 text-center relative z-10 max-w-7xl">
        <div className="animate-fade-in-up">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent p-1">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <img
                  src="/doreen-profile.png"
                  alt="Doreen Umutoniwase"
                  className="w-28 h-28 rounded-full object-cover"
                />
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Doreen
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            UI/UX Designer & Frontend Developer
          </p>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Creating accessible, user-centered digital experiences that bridge technology and human needs. Passionate
            about designing inclusive solutions for diverse communities.
          </p>

          <div className="mb-8">
            {!showVideo ? (
              <div className="relative max-w-md mx-auto">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
                  <Button
                    onClick={() => setShowVideo(true)}
                    variant="outline"
                    size="lg"
                    className="w-full flex items-center gap-3 hover:bg-primary/5"
                  >
                    <Play className="w-5 h-5" />
                    Watch My Introduction
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">2-minute overview of my journey and expertise</p>
                </div>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto">
                <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
                  <video controls className="w-full rounded-lg" poster="/doreen-profile.png">
                    <source src="/intro-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <Button
                    onClick={() => setShowVideo(false)}
                    variant="ghost"
                    size="sm"
                    className="mt-2 text-muted-foreground hover:text-primary"
                  >
                    Close Video
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href="#projects" className="flex items-center gap-2">
                View My Work
              </a>
            </Button>
            <Button variant="outline" size="lg">
              <a href="#contact" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Get In Touch
              </a>
            </Button>
          </div>

          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://linkedin.com/in/umutoniwase-doreen-bb2727269"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/Rutikanga3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="mailto:umutondoreen@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about">
            <ArrowDown className="w-6 h-6 text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  )
}
