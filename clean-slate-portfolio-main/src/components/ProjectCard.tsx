import { ExternalLink } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  extraImages?: string[];
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
  <ScrollReveal delay={index * 80}>
    <div className="group relative overflow-hidden rounded-none border border-white/10 bg-[#050508]/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-700 h-[600px] hover:shadow-[0_0_40px_rgba(0,255,128,0.15)] flex flex-col justify-end">
      {/* Background Image */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000 ease-out grayscale group-hover:grayscale-0"
        loading="lazy"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>

      {/* Content */}
      <div className="relative z-10 p-10 flex flex-col justify-end h-full">
        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">
          {project.techStack.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 border border-white/20 rounded-full text-white backdrop-blur-md bg-white/5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Info & CTA */}
        <div className="overflow-hidden">
          <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
            {project.title.split('—')[0].trim()}
          </h3>
          <p className="text-sm text-gray-400 font-light tracking-wide transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-75 mb-8 max-w-sm line-clamp-2">
            {project.description}
          </p>
        </div>
        
        <div className="overflow-hidden">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-primary text-xs font-bold tracking-[0.2em] uppercase transform translate-y-[150%] group-hover:translate-y-0 transition-transform duration-700 delay-200 hover:text-white hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]"
          >
            View Project <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  </ScrollReveal>
);

export default ProjectCard;
