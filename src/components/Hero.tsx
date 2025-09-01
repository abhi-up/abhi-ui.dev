import { Button } from '@/components/ui/button';
import { Download, Mail, Github, Linkedin } from 'lucide-react';

const Hero = () => {
  const handleDownloadResume = () => {
    // In a real app, this would link to an actual resume file
    window.open('/resume.pdf', '_blank');
  };

  const handleContactMe = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-gradient-hero transition-all duration-500"
    >
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-foreground">Hi, I’m</span>
            <span className="gradient-text">Abhishek Upadhyay</span>
            <br />
            <span className="text-foreground">Frontend Developer</span>
            <br />
            <span className="gradient-text">& Shopify Expert</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-up stagger-2">
            Building responsive and scalable Shopify storefronts with modern web technologies
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-up stagger-3">
            <Button onClick={handleDownloadResume} className="btn-hero-primary">
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>

            <Button onClick={handleContactMe} className="btn-hero-secondary">
              <Mail className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>

          <div className="flex justify-center space-x-6 animate-fade-up stagger-4">
            <a
              href="https://github.com/abhi-up"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:scale-110 transform"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/abhishek-upadhyay"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:scale-110 transform"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
