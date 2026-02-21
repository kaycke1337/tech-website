'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'O Futuro da Inteligência Artificial em 2026',
      excerpt:
        'Descubra as tendências e inovações que estão moldando o futuro da IA e como elas podem transformar seu negócio.',
      image: 'https://images.pexels.com/photos/8108728/pexels-photo-8108728.jpeg',
      category: 'Tecnologia',
      date: '15 Jan 2026',
      readTime: '5 min',
      author: 'Ana Silva',
    },
    {
      id: 2,
      title: 'Melhores Práticas em Desenvolvimento Web Moderno',
      excerpt:
        'Um guia completo sobre as ferramentas, frameworks e metodologias essenciais para criar aplicações web de alta qualidade.',
      image: 'https://pixabay.com/get/g70844e364227e951dc674dc4bed98ced3e50a23ccb4853e0b54996e228a5e6cd66dd03e1627db4a6a8e03363d0153383.jpg',
      category: 'Desenvolvimento',
      date: '10 Jan 2026',
      readTime: '8 min',
      author: 'Rafael Lima',
    },
    {
      id: 3,
      title: 'Design Thinking: Criando Produtos Centrados no Usuário',
      excerpt:
        'Aprenda como aplicar a metodologia de Design Thinking para criar produtos que realmente atendem às necessidades dos usuários.',
      image: 'https://images.pexels.com/photos/12537427/pexels-photo-12537427.jpeg',
      category: 'Design',
      date: '5 Jan 2026',
      readTime: '6 min',
      author: 'Marina Costa',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="blog" className="section-padding gradient-mesh">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Últimos <span className="text-gradient">Insights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Artigos e novidades sobre tecnologia, desenvolvimento e inovação
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {posts.map((post) => (
            <motion.article
              key={post.id}
              className="card-glass rounded-[var(--radius-card)] overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-(--color-primary) transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{post.excerpt}</p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Por {post.author}</span>
                  <motion.button
                    className="flex items-center gap-2 text-sm font-medium"
                    style={{ color: 'var(--color-primary)' }}
                    whileHover={{ gap: '8px' }}
                    transition={{ duration: 0.2 }}
                  >
                    Ler Mais
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="#"
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Todos os Artigos
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
