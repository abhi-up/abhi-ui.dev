import { Button } from '@/components/ui/button';
import { Code, Coffee, Heart, Users } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code, value: "50+", label: "Projects Completed" },
    { icon: Users, value: "25+", label: "Happy Clients" },
    { icon: Coffee, value: "1000+", label: "Cups of Coffee" },
    { icon: Heart, value: "5", label: "Years Experience" }
  ];

  return (
    <section id="about-section" className="section-padding bg-muted/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate Frontend Developer with deep expertise in the Shopify ecosystem. 
                My journey in web development started 5 years ago, and I've been dedicated to 
                creating exceptional e-commerce experiences ever since.
              </p>
              
              <p>
                I specialize in building responsive, high-performing Shopify stores that not only 
                look stunning but also drive conversions. From custom theme development to complex 
                app integrations, I bring a perfect blend of creativity and technical excellence 
                to every project.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring the latest web technologies, 
                contributing to open-source projects, or sharing my knowledge through blog posts 
                and community forums. I believe in continuous learning and staying ahead of 
                industry trends.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button className="btn-hero-primary">
                Download Resume
              </Button>
              <Button 
                variant="outline" 
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Talk
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="animate-fade-up stagger-2">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`card-tech text-center group animate-fade-up stagger-${index + 3}`}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="card-tech mt-6 bg-gradient-primary text-primary-foreground">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Ready to Collaborate?</h3>
                <p className="text-primary-foreground/80 text-sm">
                  I'm always excited to work on innovative projects and help businesses 
                  grow their online presence through exceptional Shopify development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;