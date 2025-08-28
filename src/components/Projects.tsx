import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Monitor } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Custom Shopify Theme",
      role: "Lead Frontend Developer",
      description: "Developed a fully responsive, mobile-first Shopify theme with advanced product filtering, mega menu, and optimized checkout flow. Achieved 95+ Lighthouse performance score.",
      techStack: ["Liquid", "JavaScript", "SCSS", "Shopify CLI", "Webpack"],
      demoLink: "https://demo-store.myshopify.com",
      githubLink: "https://github.com/example/shopify-theme",
      features: ["Mobile-first Design", "Advanced Filtering", "SEO Optimized", "Performance Focused"]
    },
    {
      title: "E-commerce Storefront Clone",
      role: "Full-Stack Developer",
      description: "Built a modern e-commerce platform clone with React and integrated Shopify Storefront API. Features include cart management, product search, and customer authentication.",
      techStack: ["React.js", "TypeScript", "Shopify Storefront API", "Tailwind CSS", "GraphQL"],
      demoLink: "https://storefront-clone.vercel.app",
      githubLink: "https://github.com/example/storefront-clone",
      features: ["React Integration", "Cart Management", "Search Functionality", "User Authentication"]
    },
    {
      title: "Shopify Discount App",
      role: "App Developer",
      description: "Created a Shopify app for automated discount management with custom rules engine. Increased merchant conversion rates by 25% through strategic discount placement.",
      techStack: ["Node.js", "Shopify Polaris", "GraphQL", "MongoDB", "Express.js"],
      demoLink: "https://apps.shopify.com/discount-pro",
      githubLink: "https://github.com/example/discount-app",
      features: ["Automated Rules", "Analytics Dashboard", "Bulk Operations", "Merchant Portal"]
    },
    {
      title: "Performance Optimization Suite",
      role: "Technical Lead",
      description: "Developed a comprehensive optimization toolkit for Shopify stores. Reduced average page load time by 40% and improved Core Web Vitals across client stores.",
      techStack: ["JavaScript", "Lighthouse CI", "Critical CSS", "Image Optimization", "CDN"],
      demoLink: "https://optimization-suite.com",
      githubLink: "https://github.com/example/perf-suite",
      features: ["Speed Analysis", "Image Optimization", "Code Splitting", "Performance Monitoring"]
    }
  ];

  return (
    <section id="projects" className="section-padding bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text animate-fade-up">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-up stagger-2">
            Showcasing expertise in Shopify development and modern frontend technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className={`card-tech group animate-fade-up stagger-${index + 3}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-accent font-medium">
                    {project.role}
                  </p>
                </div>
                <Monitor className="text-muted-foreground group-hover:text-primary transition-colors" size={20} />
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2">Key Features:</h4>
                <div className="flex flex-wrap gap-1">
                  {project.features.map((feature) => (
                    <Badge key={feature} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-2">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <Button variant="outline" size="sm" asChild>
                  <a 
                    href={project.demoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;