import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Senior Shopify Developer",
      company: "E-commerce Solutions Inc.",
      location: "Remote",
      period: "2023 - Present",
      type: "Full-time",
      description: "Leading development of enterprise Shopify Plus solutions for high-volume merchants. Collaborated with UX/UI designers and backend developers to deliver scalable e-commerce platforms.",
      achievements: [
        "Increased client conversion rates by 35% through strategic UX improvements",
        "Optimized site performance resulting in 50% faster load times",
        "Led team of 3 developers on major theme redesign project",
        "Implemented advanced analytics tracking and reporting systems"
      ],
      technologies: ["Shopify Plus", "Liquid", "React", "GraphQL", "Node.js"]
    },
    {
      title: "Frontend Developer",
      company: "Digital Agency Pro",
      location: "New York, NY",
      period: "2022 - 2023",
      type: "Full-time",
      description: "Developed custom Shopify themes and web applications for diverse client portfolio. Specialized in responsive design and performance optimization.",
      achievements: [
        "Built 15+ custom Shopify themes with 95+ Lighthouse scores",
        "Reduced client development time by 40% through component libraries",
        "Mentored junior developers on best practices and code reviews",
        "Implemented automated testing workflows improving code quality"
      ],
      technologies: ["JavaScript", "CSS3", "Shopify", "Webpack", "Git"]
    },
    {
      title: "Shopify Developer (Freelance)",
      company: "Various Clients",
      location: "Remote",
      period: "2021 - 2022",
      type: "Freelance",
      description: "Provided Shopify development services to small and medium businesses. Specialized in theme customization and app integration.",
      achievements: [
        "Completed 25+ successful Shopify projects",
        "Maintained 5-star rating across all client reviews",
        "Developed reusable theme components saving 60% development time",
        "Created comprehensive documentation for client handoffs"
      ],
      technologies: ["Liquid", "JavaScript", "CSS", "Shopify APIs", "JSON"]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "Dr. A.P.J Abdul Kalam Technical University (AKTU)",
      period: "2020 - 2024",
      achievements: ["Graduated with First Division",  "Completed industry-level projects"]
    }
  ];

  const certifications = [
    "Shopify Theme Development Certification",
    "Advanced JavaScript (freeCodeCamp)",
    "Responsive Web Design Certification",
    "React Developer Certification",
    "Google Analytics Certified"
  ];

  return (
    <section id="experience" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text animate-fade-up">
            Experience & Education
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-up stagger-2">
            Professional journey in frontend development and Shopify expertise
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 animate-fade-up stagger-3">Work Experience</h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div 
                key={exp.title}
                className={`card-tech animate-fade-up stagger-${index + 4}`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-primary mb-1">
                      {exp.title}
                    </h4>
                    <p className="text-lg font-medium text-foreground mb-2">
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="mr-2 h-4 w-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="mr-2 h-4 w-4" />
                      {exp.location}
                    </div>
                    <Badge variant="outline" className="w-fit">
                      <Briefcase className="mr-1 h-3 w-3" />
                      {exp.type}
                    </Badge>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mb-4">
                  <h5 className="font-semibold mb-2">Key Achievements:</h5>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold mb-2">Technologies:</h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 animate-fade-up">Education</h3>
          {education.map((edu, index) => (
            <div 
              key={edu.degree}
              className={`card-tech animate-fade-up stagger-${index + 2}`}
            >
              <h4 className="text-xl font-semibold text-primary mb-1">
                {edu.degree}
              </h4>
              <p className="text-lg font-medium text-foreground mb-2">
                {edu.school}
              </p>
              <div className="flex items-center text-muted-foreground mb-4">
                <Calendar className="mr-2 h-4 w-4" />
                {edu.period}
              </div>
              <div className="flex flex-wrap gap-2">
                {edu.achievements.map((achievement) => (
                  <Badge key={achievement} variant="outline" className="text-accent">
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 animate-fade-up">Certifications</h3>
          <div className="card-tech animate-fade-up stagger-2">
            <div className="grid md:grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <div 
                  key={cert}
                  className="flex items-center p-3 bg-muted/50 rounded-lg"
                >
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;