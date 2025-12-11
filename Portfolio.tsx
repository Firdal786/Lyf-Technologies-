import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import portfolioImg1 from "@assets/generated_images/modern_software_development_team_collaborating_in_futuristic_office.png";
import portfolioImg2 from "@assets/generated_images/mobile_app_development_showcase_with_diverse_smartphone_screens.png";
import portfolioImg3 from "@assets/generated_images/digital_marketing_dashboard_with_analytics_graphs.png";
import portfolioImg4 from "@assets/generated_images/modern_graphic_design_studio_workspace.png";

export default function Portfolio() {
  const projects = [
    {
      title: "EduTech Institute Platform",
      category: "Web Development",
      image: portfolioImg1,
      tags: ["React", "Node.js", "LMS"]
    },
    {
      title: "FreshMart Delivery App",
      category: "Mobile App",
      image: portfolioImg2,
      tags: ["Flutter", "Firebase", "E-commerce"]
    },
    {
      title: "GrowthMax Marketing",
      category: "Digital Marketing",
      image: portfolioImg3,
      tags: ["SEO", "Social Media", "Analytics"]
    },
    {
      title: "Urban Cafe Branding",
      category: "Graphic Design",
      image: portfolioImg4,
      tags: ["Logo", "Menu Design", "Social Assets"]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-20">
      <Navbar />
      
      <section className="py-20 bg-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold mb-6"
          >
            Our <span className="text-gradient">Work</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            A showcase of our recent projects and success stories.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="glass border-white/5 overflow-hidden group hover:border-primary/50 transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-bold text-lg border border-white/30 px-6 py-2 rounded-full glass">View Project</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-primary text-sm font-bold mb-1">{project.category}</div>
                        <h3 className="font-display text-2xl font-bold">{project.title}</h3>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag, tIndex) => (
                        <Badge key={tIndex} variant="secondary" className="bg-white/10 text-gray-300 hover:bg-white/20">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
