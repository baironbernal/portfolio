
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Github,
  ExternalLink,
  Mail,
  Linkedin,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Code,
  Zap,
  Rocket,
  Star,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { experience, projects, skills, education } from "./data/information"
import Header from "./components/Header"

export default function Component() {
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-green/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute top-40 right-20 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-neon-blue/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Header */}
      <Header/>

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" id="hero">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border border-neon-green/30 mb-6">
                <Zap className="w-4 h-4 text-neon-green animate-pulse-neon" />
                <span className="text-sm text-neon-green">7+ years experience</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6">
                <span className="gradient-text">Full Stack</span>
                <br />
                <span className="text-white neon-text">Developer</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                Full-Stack Developer with 7+ years of experience crafting scalable digital solutions with Laravel,
                React.js, and AWS. Specialized in e-commerce, enterprise systems, and cloud infrastructure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-neon-green text-black hover:bg-neon-green/90 neon-border border-neon-green animate-glow font-semibold"
                  asChild
                >
                  <Link href="#projects" className="flex items-center gap-2">
                    <Rocket className="w-4 h-4" />
                    View My Work
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-neon-pink text-neon-pink hover:bg-neon-pink/10 neon-border font-semibold bg-transparent"
                  asChild
                >
                  <Link href="#contact" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Let's Connect
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex-shrink-0 relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-green to-neon-blue rounded-full blur-2xl opacity-30 animate-pulse-neon"></div>
                <Image
                  src="/me.png"
                  alt="Bairon Avatar"
                  width={400}
                  height={400}
                  className="relative rounded-full border-4 border-neon-green/50 animate-float"
                />
              </div>
              <div
                className="absolute -top-4 -right-4 bg-neon-pink/20 backdrop-blur-sm rounded-full p-3 animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <Code className="w-8 h-8 text-neon-pink" />
              </div>
              <div
                className="absolute -bottom-4 -left-4 bg-neon-blue/20 backdrop-blur-sm rounded-full p-3 animate-float"
                style={{ animationDelay: "1.5s" }}
              >
                <Star className="w-8 h-8 text-neon-blue" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Hey! I'm Bairon, a passionate Full-Stack Developer with over 7 years of experience specializing in
                Laravel, React.js, and cloud infrastructure (AWS, Azure). I've contributed to scalable projects across
                e-commerce, marketing, and enterprise systems.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My expertise spans backend/API development, modern frontend frameworks, and DevOps integration. I'm
                always exploring new technologies and applying microservices, SSR, and CI/CD pipelines to create robust
                architectures and impactful digital solutions.
              </p>
              <div className="flex items-center gap-4 text-gray-300">
                <MapPin className="w-5 h-5 text-neon-blue" />
                <span>Bogotá, Colombia</span>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-neon-green neon-text">Skills & Technologies</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skills.map((skill, index) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="glass-effect border border-neon-green/30 text-neon-green hover:border-neon-green/60 transition-all duration-300 justify-center py-2"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="relative py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="gradient-text">Experience & Education</span>
          </h2>
          <Tabs defaultValue="experience" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 glass-effect border border-neon-green/30">
              <TabsTrigger
                value="experience"
                className="flex items-center gap-2 data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
              >
                <Briefcase className="w-4 h-4" />
                Experience
              </TabsTrigger>
              <TabsTrigger
                value="education"
                className="flex items-center gap-2 data-[state=active]:bg-neon-blue/20 data-[state=active]:text-neon-blue"
              >
                <GraduationCap className="w-4 h-4" />
                Education
              </TabsTrigger>
            </TabsList>

            <TabsContent value="experience" className="space-y-6 mt-8">
              {experience.map((job, index) => (
                <Card
                  key={index}
                  className="glass-effect border border-neon-green/30 hover:border-neon-green/60 transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-neon-green">{job.title}</CardTitle>
                        <CardDescription className="text-lg text-gray-300">{job.company}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2 text-neon-blue">
                        <Calendar className="w-4 h-4" />
                        <span>{job.period}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-4">{job.description}</p>
                    <ul className="space-y-2">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-neon-pink rounded-full mt-2 flex-shrink-0 animate-pulse-neon" />
                          <span className="text-gray-300">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="education" className="space-y-6 mt-8">
              <Card className="glass-effect border border-neon-blue/30 hover:border-neon-blue/60 transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-neon-blue">{education[0].title}</CardTitle>
                      <CardDescription className="text-lg text-gray-300">
                        {education[0].institution}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-neon-green">
                      <Calendar className="w-4 h-4" />
                      <span>{education[0].year}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">
                  {education[0].description}
                  </p>
                  <ul className="space-y-2">
                    {education[0].highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-neon-pink rounded-full mt-2 flex-shrink-0 animate-pulse-neon" />
                        <span className="text-gray-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className={`overflow-hidden glass-effect transition-all duration-300 hover:scale-105 ${
                  project.featured
                    ? "border border-neon-green/50 hover:border-neon-green"
                    : "border border-neon-blue/30 hover:border-neon-blue/60"
                }`}
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  {project.featured && (
                    <div className="absolute top-4 right-4 bg-neon-green/20 backdrop-blur-sm rounded-full px-3 py-1 border border-neon-green/50">
                      <span className="text-neon-green text-sm font-semibold">Featured</span>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className={project.featured ? "text-neon-green" : "text-neon-blue"}>{project.title}</span>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-neon-green/20 hover:text-neon-green"
                        asChild
                      >
                        <Link href={project.github} target="_blank">
                          <Github className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-neon-pink/20 hover:text-neon-pink"
                        asChild
                      >
                        <Link href={project.demo} target="_blank">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardTitle>
                  <CardDescription className="text-gray-300">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-neon-pink/50 text-neon-pink hover:bg-neon-pink/10 transition-colors duration-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="gradient-text">Let's Build Something Amazing</span>
          </h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Got an exciting project in mind? I'm always up for new challenges and collaborations. Let's turn your
              ideas into reality with some awesome code! 🚀
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-neon-green text-black hover:bg-neon-green/90 neon-border border-neon-green animate-glow font-semibold"
                asChild
              >
                <Link href="mailto:baironbernal263@gmail.com" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Send Email
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-neon-blue text-neon-blue hover:bg-neon-blue/10 neon-border font-semibold bg-transparent"
                asChild
              >
                <Link href="https://www.linkedin.com/in/bernalbairon/" target="_blank" className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-neon-green/20 py-8 glass-effect">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} Bairon Bernal. Made with 💚 and lots of ☕
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-neon-green/20 hover:text-neon-green" asChild>
                <Link href="https://github.com/baironbernal" target="_blank">
                  <Github className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-neon-blue/20 hover:text-neon-blue" asChild>
                <Link href="https://www.linkedin.com/in/bernalbairon/" target="_blank">
                  <Linkedin className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-neon-pink/20 hover:text-neon-pink" asChild>
                <Link href="mailto:baironbernal263@gmail.com">
                  <Mail className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
