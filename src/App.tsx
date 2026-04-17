import { motion } from "motion/react";
import { Github, Linkedin, Mail, ExternalLink, ChevronDown, Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { PROJECTS, Project } from "./constants";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-brand-secondary text-brand-primary font-sans">
      {/* Header com Menu */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-display font-bold tracking-tight"
          >
            FLAVIO<span className="text-accent">.DEV</span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            <a href="#sobre" className="hover:text-accent transition-colors">Sobre</a>
            <a href="#projetos" className="hover:text-accent transition-colors">Projetos</a>
            <a href="#contato" className="hover:text-accent transition-colors">Contato</a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-brand-primary" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center space-y-6 md:hidden"
          >
            <a href="#sobre" onClick={toggleMenu} className="text-lg font-medium">Sobre</a>
            <a href="#projetos" onClick={toggleMenu} className="text-lg font-medium">Projetos</a>
            <a href="#contato" onClick={toggleMenu} className="text-lg font-medium">Contato</a>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-none mb-6">
              Criando experiências <br/> <span className="text-accent">digitais</span> únicas.
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              Desenvolvedor Full Stack apaixonado por transformar ideias complexas em soluções simples e elegantes.
            </p>
            <div className="flex space-x-4 justify-center">
              <a 
                href="#projetos" 
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
              >
                Ver Projetos
              </a>
              <div className="flex items-center space-x-4 px-4">
                <a href="#" className="hover:text-accent transition-colors"><Github size={20}/></a>
                <a href="#" className="hover:text-accent transition-colors"><Linkedin size={20}/></a>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10"
          >
            <ChevronDown size={32} className="text-gray-400" />
          </motion.div>
        </section>

        {/* Sobre Mim Section */}
        <section id="sobre" className="py-24 bg-white px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <img 
                src="https://picsum.photos/seed/profile/800/1000" 
                alt="Profile" 
                className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-accent font-mono text-sm tracking-tighter uppercase mb-4 block">01 / Sobre Mim</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                Um pouco da minha trajetória profissional.
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Olá! Sou o Flavio, um desenvolvedor com foco em tecnologias modernas da web. Meu objetivo é sempre entregar código limpo, testável e escalável, sem abrir mão de uma interface de usuário excepcional.
                </p>
                <p>
                  Acredito que a tecnologia deve ser uma ferramenta para empoderar pessoas e negócios. Por isso, busco me manter constantemente atualizado com as últimas tendências do mercado, como <strong>Cloud Computing, Microserviços e IA</strong>.
                </p>
                <div className="pt-6 grid grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-100 rounded-xl">
                    <h4 className="font-bold text-xl mb-2">3+ Anos</h4>
                    <p className="text-sm text-gray-500">De experiência no mercado de tecnologia</p>
                  </div>
                  <div className="p-4 border border-gray-100 rounded-xl">
                    <h4 className="font-bold text-xl mb-2">20+</h4>
                    <p className="text-sm text-gray-500">Projetos entregues com sucesso</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meus Projetos Section (Dynamic Rendering) */}
        <section id="projetos" className="py-24 px-6 bg-brand-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="text-accent font-mono text-sm tracking-tighter uppercase mb-4 block">02 / Portfólio</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold">Meus Projetos</h2>
              </div>
              <div className="hidden md:block">
                <p className="text-gray-500 max-w-sm text-right italic">
                  "O design não é apenas o que parece e o que se sente. O design é como funciona."
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROJECTS.map((project: Project, index: number) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                >
                  <div className="relative overflow-hidden aspect-video">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-full text-brand-primary transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <ExternalLink size={24} />
                      </a>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-mono border border-gray-200 px-2 py-1 rounded uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-gray-600 mb-6 flex-grow">{project.description}</p>
                    <a 
                      href={project.link} 
                      className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-accent hover:gap-3 transition-all"
                    >
                      Ver detalhes <ExternalLink size={16} className="ml-2" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer id="contato" className="bg-brand-primary text-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="max-w-md">
            <h2 className="text-4xl font-display font-bold mb-6">Vamos trabalhar juntos?</h2>
            <p className="text-gray-400 text-lg mb-8">
              Estou sempre aberto a novos projetos, colaborações criativas ou apenas uma conversa sobre tecnologia.
            </p>
            <div className="space-y-4">
              <a 
                href="mailto:flaviomedeiros25@gmail.com" 
                className="text-xl md:text-2xl font-medium border-b-2 border-accent hover:text-accent transition-all pb-1 flex items-center gap-3 group w-fit"
              >
                <Mail className="group-hover:scale-110 transition-transform" /> flaviomedeiros25@gmail.com
              </a>
              <a 
                href="https://wa.me/5589981107440" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl md:text-2xl font-medium border-b-2 border-accent hover:text-accent transition-all pb-1 flex items-center gap-3 group w-fit"
              >
                <Phone className="group-hover:scale-110 transition-transform" /> (89) 98110-7440
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 text-sm uppercase tracking-widest">
            <div>
              <h4 className="text-gray-500 mb-6">Social</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-accent transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Instagram</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-500 mb-6">Navegação</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
                <li><a href="#sobre" className="hover:text-accent transition-colors">Sobre</a></li>
                <li><a href="#projetos" className="hover:text-accent transition-colors">Projetos</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between text-xs text-gray-500 gap-4 uppercase tracking-widest">
          <p>© 2026 Flavio. Todos os direitos reservados.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

