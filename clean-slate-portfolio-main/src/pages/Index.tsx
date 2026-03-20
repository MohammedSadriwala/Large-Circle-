import SideNav from "@/components/SideNav";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectCard, { type Project } from "@/components/ProjectCard";
import { ArrowDown, Mail, Phone, Send } from "lucide-react";

import heroImage from "@/assets/hero-image.jpg";
import project1 from "@/assets/kastra-ui.jpg";
import project2 from "@/assets/Picture2.png";
import project3 from "@/assets/Picture3.png";

const projects: Project[] = [
  {
    title: "Kastra — E-Commerce Platform",
    description:
      "A modern e-commerce experience with clean UI, product filtering, and seamless checkout flow.",
    image: project1,
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    liveUrl: "http://kastra.in/",
    extraImages: [],
  },
  {
    title: "FinTrack — Dashboard App",
    description:
      "Strategy-driven design that transforms businesses into unforgettable brands.",
    image: project2,
    techStack: ["React", "Chart.js", "Supabase", "Tailwind"],
    liveUrl: "https://preview--designwize-black-white-showcase.lovable.app/?__lovable_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoibzlQcURrbmhWZ2dqT29BSm8ycFQxUURzSmNnMiIsInByb2plY3RfaWQiOiI4ZDU3NjYxNC05MTcxLTQwMDctYTFjMy1iYzMxODYzMGJjY2MiLCJhY2Nlc3NfdHlwZSI6InByb2plY3QiLCJpc3MiOiJsb3ZhYmxlLWFwaSIsInN1YiI6IjhkNTc2NjE0LTkxNzEtNDAwNy1hMWMzLWJjMzE4NjMwYmNjYyIsImF1ZCI6WyJsb3ZhYmxlLWFwcCJdLCJleHAiOjE3NzQ2MDE5NzYsIm5iZiI6MTc3Mzk5NzE3NiwiaWF0IjoxNzczOTk3MTc2fQ.FuoUkjERmbcmE1mvRna7v6jtYoQibgycuPVfrXJvwadhgzADU3VS0QcH8KiVrljdfnNSa4IeTh14FGfOrtKDw-9qptx2BZnnFOnDh1a6d9G1GRu1PxNY6oFmPXhO3uG13DnWTyWpaNVVh88rI5Dgkopr9tp7NpwBr6XX5TMZ4qWOv_XGPfDATvcTrSfT2_QZiUendGlMS7L7YXfuy-OH_2Op45v_IZoOkWw80ljymJ4-Hqf3FUNJZR2hVStXt3xsAJoUevUMrlOpS7g-1Xvv_3_DCV-v71edrBhU2lG7qPmo_oeZAcDsE3nBiCIKwykejlSxUCeORxXMTOmzFv6kAubgRC_2fvHerEgcoOU-9i_DtmBOaC1LyXIZpBWTX9Of-tjUYI0HbQDIgvx9GryJjNJLj8FcDJwAFZUf4FMCZxn2Akg4nOtE_THAJHp6O7JFaSueZPGE2FlZe1l06ntze6meMK0LIZtPZdES1L669CbtsZo0e7tbMwBM6DUIhZGvM83V8OAtjUeFaBeiupBkopaV48tGPxpQIfvZ5ZJbUUWV5LAhdZHJmOt1s_GEfgLW6hmTqgV9JZTWOaGTpBcAFNsQyr4T1_BePtq8GQYnmeQK6_SAjh6VlarEg-4IcgxocDTjh7UVeYunBIFcQV2jFgcZtPAVt53ACRgP9pUawZU",
  },
  {
    title: "Furnistaa — Home Furnishing Brand",
    description:
      "Premium home furnishings and fabrics crafted to bring elegance, comfort, and timeless style to every space.",
    image: project3,
    techStack: ["HTML", "CSS", "JavaScript", "React"],
    liveUrl: "http://furnistaa.com",
  },
];

const services = [
  { title: "Web Development", desc: "Responsive, performant web applications built with modern frameworks." },
  { title: "UI/UX Design", desc: "User-centered design that balances aesthetics with usability." },
  { title: "Brand Strategy", desc: "Cohesive visual identities that communicate your story." },
];

const Index = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="scroll-smooth">
      <SideNav />

      <main className="lg:ml-[var(--nav-width)]">
        {/* Hero */}
        <section id="home" className="min-h-screen flex items-center px-6 md:px-16 py-24 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="max-w-7xl w-full mx-auto relative z-10 flex flex-col justify-center">
            <div className="space-y-12 animate-fade-up max-w-5xl">
              <h1 className="text-7xl md:text-8xl lg:text-[9rem] font-black uppercase tracking-tighter leading-[0.9] flex flex-col gap-4">
                <span className="text-white">Large</span>
                <span className="text-[#00e68a] drop-shadow-[0_0_15px_rgba(0,230,138,0.2)]">Circle</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-2xl max-w-2xl font-light leading-relaxed tracking-wide">
                We design and build high-end software that solves complex problems with structural elegance.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => scrollTo("#projects")}
                  className="inline-flex items-center gap-4 px-10 py-5 border border-white/20 hover:border-primary text-white hover:text-primary text-sm font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,255,128,0.2)] group bg-[#050508]/40 backdrop-blur-md"
                >
                  Explore Work <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-6 md:px-16 py-32 relative">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            <ScrollReveal>
              <div className="flex flex-col gap-2">
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-outline">Our</h2>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">Vision</h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80} className="flex items-end">
              <p className="text-gray-400 leading-relaxed text-lg flex items-end lg:text-xl max-w-prose font-light tracking-wide lg:mb-4">
                We are a digital agency focused on building clean, functional products. With experience across the full stack, we bring ideas to life through thoughtful code and intentional design. We believe great software feels invisible — it just works.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="px-6 md:px-16 py-32 relative text-white">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="mb-20 flex flex-col gap-2">
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-outline">Core</h2>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">Expertise</h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 relative z-10">
              {services.map((s, i) => (
                <ScrollReveal key={s.title} delay={i * 80} className="h-full flex flex-col">
                  <div className="p-10 lg:p-14 flex-1 flex flex-col justify-center border-b border-r border-white/10 bg-[#050508]/40 backdrop-blur-md hover:bg-white/[0.02] transition-colors duration-500 group">
                    <div className="flex flex-col justify-center gap-6 w-full max-w-[90%] mx-auto lg:mx-0 lg:max-w-sm">
                      <div className="text-xs font-mono text-gray-500 group-hover:text-primary transition-colors tracking-widest">
                        0{i + 1}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors tracking-wide uppercase">
                        {s.title}
                      </h3>
                      <p className="text-sm text-gray-400 font-light leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="px-6 md:px-16 py-32 relative">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <ScrollReveal>
              <div className="mb-20 flex flex-col gap-2">
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-outline">Selected</h2>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">Works</h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {projects.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 md:px-16 py-32 border-t border-white/5 bg-[#050508]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="mb-14 flex flex-col gap-2">
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-outline">Let's</h2>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">Connect</h2>
              </div>
            </ScrollReveal>

            <div className="max-w-4xl flex flex-col gap-8">
              <ScrollReveal delay={80}>
                <div>
                  <h4 className="text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">Email</h4>
                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=lokhandwalajafer@gmail.com&su=Project%20Inquiry&body=Hi,%20I%20want%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-3xl md:text-5xl lg:text-6xl font-black text-white hover:text-primary transition-colors border-b-[3px] border-white/20 hover:border-primary pb-3 break-all email-link"
                  >
                    lokhandwalajafer@gmail.com
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={160}>
                <div>
                  <h4 className="text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">Phone</h4>
                  <p className="text-xl md:text-2xl font-light text-gray-500 tracking-widest">
                    +919619643014
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 md:px-16 py-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © 2026 Portfolio. Built with care.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
