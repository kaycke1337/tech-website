'use client';

import { motion } from 'framer-motion';
import {
  Code,
  Smartphone,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Desenvolvimento Web',
      description:
        'Criamos aplicações web modernas, responsivas e de alta performance usando as tecnologias mais recentes.',
      color: '#1560BD',
    },
    {
      icon: Smartphone,
      title: 'Aplicativos Mobile',
      description:
        'Desenvolvemos apps nativos e híbridos para iOS e Android com experiência excepcional do usuário.',
      color: '#536878',
    },
    {
      icon: Cloud,
      title: 'Soluções em Nuvem',
      description:
        'Infraestrutura escalável e segura na nuvem para otimizar seus processos e reduzir custos.',
      color: '#708090',
    },
    {
      icon: BrainCircuit,
      title: 'AI & Machine Learning',
      description:
        'Implementamos soluções de inteligência artificial para automação e insights avançados.',
      color: '#1560BD',
    },
    {
      icon: ShieldCheck,
      title: 'Cibersegurança',
      description:
        'Protegemos seus dados e sistemas com as melhores práticas de segurança da informação.',
      color: '#536878',
    },
    {
      icon: BarChart3,
      title: 'Análise de Dados',
      description:
        'Transformamos dados em insights acionáveis através de análises avançadas e visualizações.',
      color: '#708090',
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
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos <span className="text-gradient">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Oferecemos soluções completas para transformar suas ideias em realidade digital
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="card-glass p-8 rounded-[var(--radius-card)] transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] group"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}15, ${service.color}30)`,
                  }}
                >
                  <Icon className="w-8 h-8" style={{ color: service.color }} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
