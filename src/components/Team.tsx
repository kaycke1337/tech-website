'use client';

import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter } from 'lucide-react';

const Team = () => {
  const team = [
    {
      name: 'Ana Silva',
      role: 'CEO & Founder',
      image: 'https://i.pravatar.cc/300?img=5',
      bio: 'Especialista em transformação digital com 15 anos de experiência',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Carlos Santos',
      role: 'CTO',
      image: 'https://i.pravatar.cc/300?img=12',
      bio: 'Arquiteto de soluções e líder técnico de projetos complexos',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Marina Costa',
      role: 'Head of Design',
      image: 'https://i.pravatar.cc/300?img=10',
      bio: 'Designer premiada com foco em experiência do usuário',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Rafael Lima',
      role: 'Lead Developer',
      image: 'https://i.pravatar.cc/300?img=13',
      bio: 'Desenvolvedor full-stack especialista em arquiteturas escaláveis',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Juliana Mendes',
      role: 'Product Manager',
      image: 'https://i.pravatar.cc/300?img=20',
      bio: 'Estrategista de produtos com foco em inovação e resultados',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Pedro Alves',
      role: 'DevOps Engineer',
      image: 'https://i.pravatar.cc/300?img=15',
      bio: 'Especialista em infraestrutura cloud e automação',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Beatriz Oliveira',
      role: 'Data Scientist',
      image: 'https://i.pravatar.cc/300?img=16',
      bio: 'Cientista de dados com expertise em IA e machine learning',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
    {
      name: 'Lucas Ferreira',
      role: 'Security Engineer',
      image: 'https://i.pravatar.cc/300?img=14',
      bio: 'Especialista em cibersegurança e proteção de dados',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="team" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossa <span className="text-gradient">Equipe</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conheça os especialistas por trás das nossas soluções inovadoras
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="group"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="card-glass rounded-[var(--radius-card)] overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]">
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Social links overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <div className="flex gap-4">
                      <motion.a
                        href={member.social.linkedin}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Linkedin className="w-5 h-5 text-white" />
                      </motion.a>
                      <motion.a
                        href={member.social.github}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github className="w-5 h-5 text-white" />
                      </motion.a>
                      <motion.a
                        href={member.social.twitter}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Twitter className="w-5 h-5 text-white" />
                      </motion.a>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <div className="text-sm font-medium mb-3" style={{ color: 'var(--color-primary)' }}>
                    {member.role}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
