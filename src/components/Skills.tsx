import { useState } from "react";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaShopify, FaGitAlt, FaDatabase,
} from "react-icons/fa";
import {
  SiTailwindcss, SiNextdotjs, SiBootstrap, SiTypescript, SiExpress, SiMongodb, SiGraphql, SiWebpack, SiJest
} from "react-icons/si";
import { Code2, Server, ShoppingBag, Settings } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code2 size={20} />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-gray-200" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-500" /> },
    ],
  },
  {
    title: "Backend",
    icon: <Server size={20} />,
    skills: [
      { name: "Node.js", icon: <FaNode className="text-green-500" /> },
      { name: "Express.js", icon: <SiExpress className="text-gray-400" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "MySQL", icon: <FaDatabase className="text-indigo-500" /> },
      { name: "GraphQL", icon: <SiGraphql className="text-pink-500" /> },
      { name: "REST APIs", icon: <FaDatabase className="text-yellow-500" /> },
    ],
  },
  {
    title: "Shopify",
    icon: <ShoppingBag size={20} />,
    skills: [
      { name: "Theme Development", icon: <FaShopify className="text-green-500" /> },
      { name: "Shopify Liquid", icon: <FaShopify className="text-green-400" /> },
      { name: "Custom Sections", icon: <FaShopify className="text-emerald-400" /> },
      { name: "App Integration", icon: <FaShopify className="text-teal-400" /> },
      { name: "Performance Optimization", icon: <FaShopify className="text-lime-400" /> },
      { name: "Storefront API", icon: <FaShopify className="text-cyan-400" /> },
    ],
  },
  {
    title: "Tools",
    icon: <Settings size={20} />,
    skills: [
      { name: "Git / GitHub", icon: <FaGitAlt className="text-orange-600" /> },
      { name: "Webpack", icon: <SiWebpack className="text-blue-400" /> },
      { name: "Testing (Jest)", icon: <SiJest className="text-red-500" /> },
      { name: "SEO Optimization", icon: <FaReact className="text-green-400" /> },
      { name: "Responsive Design", icon: <FaCss3Alt className="text-indigo-400" /> },
      { name: "Performance Audits", icon: <SiWebpack className="text-purple-400" /> },
    ],
  },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const activeSkillCategory = skillCategories.find(cat => cat.title === activeCategory);

  return (
    <section id="skills" className="section-padding bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text animate-fade-up">
            Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-up stagger-2">
            Click a category to explore my tech stack
          </p>
        </div>

        {/* Category Toggle */}
        <div className="flex justify-center mb-12 animate-fade-up stagger-3">
          <div className="flex flex-wrap gap-3 p-1 rounded-lg bg-muted/10 border border-border">
            {skillCategories.map((category) => (
              <Button
                key={category.title}
                variant={activeCategory === category.title ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveCategory(category.title)}
                className="flex items-center gap-2 transition-all"
              >
                {category.icon}
                <span>{category.title}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        {activeSkillCategory && (
          <div className="animate-fade-up stagger-4 ">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {activeSkillCategory.skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="card-tech group flex flex-col items-center justify-center gap-3 p-4 hover:scale-105 transition-all duration-300"
                >
                  <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <span className="text-xs font-medium text-center leading-tight">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;