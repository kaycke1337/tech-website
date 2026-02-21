'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Cases = () => {
  const cases = [
    {
      id: 1,
      title: 'Plataforma E-commerce',
      client: 'RetailMax',
      category: 'E-commerce',
      description:
        'Desenvolvimento de plataforma completa de vendas online com gestão integrada de estoque e pagamentos.',
      image: 'https://images.pexels.com/photos/34069/pexels-photo.jpg',
      metrics: [
        { label: 'Aumento em vendas', value: '+150%' },
        { label: 'Tempo de carregamento', value: '-60%' },
      ],
      featured: true,
    },
    {
      id: 2,
      title: 'App Fintech',
      client: 'PayFlow',
      category: 'Fintech',
      description:
        'Aplicativo mobile para gestão financeira pessoal com IA para recomendações de investimento.',
      image: 'https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg',
      metrics: [
        { label: 'Usuários ativos', value: '50k+' },
        { label: 'Rating na loja', value: '4.8★' },
      ],
      featured: false,
    },
    {
      id: 3,
      title: 'Portal de Saúde',
      client: 'MediCare',
      category: 'Saúde',
      description:
        'Sistema web para agendamento e telemedicina com prontuário eletrônico integrado.',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
      metrics: [
        { label: 'Consultas/mês', value: '10k+' },
        { label: 'Satisfação', value: '98%' },
      ],
      featured: false,
    },
  ];

  return (
    <section id="cases" className="section-padding gradient-mesh">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Cases</span> de Sucesso
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Projetos que geraram resultados reais para nossos clientes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Featured Case - Large */}
          <motion.div
            className="md:row-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="card-glass rounded-[var(--radius-card)] overflow-hidden h-full group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={cases[0].image}
                  alt={cases[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium">
                    {cases[0].category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="text-sm font-medium mb-2" style={{ color: 'var(--color-primary)' }}>
                  {cases[0].client}
                </div>
                <h3 className="text-3xl font-bold mb-4">{cases[0].title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{cases[0].description}</p>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  {cases[0].metrics.map((metric, idx) => (
                    <div key={idx}>
                      <div className="text-2xl font-bold text-gradient">{metric.value}</div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <motion.button
                  className="flex items-center gap-2 font-medium"
                  style={{ color: 'var(--color-primary)' }}
                  whileHover={{ gap: '12px' }}
                  transition={{ duration: 0.2 }}
                >
                  Ver Case Completo
                  <ArrowUpRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Regular Cases - Smaller */}
          {cases.slice(1).map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="card-glass rounded-[var(--radius-card)] overflow-hidden h-full group cursor-pointer">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium">
                      {caseItem.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm font-medium mb-2" style={{ color: 'var(--color-primary)' }}>
                    {caseItem.client}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{caseItem.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{caseItem.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {caseItem.metrics.map((metric, idx) => (
                      <div key={idx}>
                        <div className="text-xl font-bold text-gradient">{metric.value}</div>
                        <div className="text-xs text-gray-600">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    className="flex items-center gap-2 text-sm font-medium"
                    style={{ color: 'var(--color-primary)' }}
                    whileHover={{ gap: '8px' }}
                    transition={{ duration: 0.2 }}
                  >
                    Ver Mais
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
