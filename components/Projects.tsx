'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { 
  Github, 
  ExternalLink, 
  Code, 
  Zap,
  Cpu,
  Wifi,
  Smartphone,
  Lightbulb
} from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Sistema de Monitoramento IoT',
    description: 'Sistema completo de monitoramento de temperatura e umidade usando ESP32 e dashboard web.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
    technologies: ['ESP32', 'Arduino', 'JavaScript', 'HTML/CSS'],
    category: 'IoT',
    difficulty: 'Intermediário',
    duration: '2 semanas',
    github: '#',
    demo: '#',
    icon: Wifi,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 2,
    title: 'Controle de LEDs RGB',
    description: 'Projeto de controle de fita LED RGB com interface mobile e efeitos personalizados.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=300&fit=crop',
    technologies: ['Arduino', 'React Native', 'Bluetooth', 'C++'],
    category: 'Automação',
    difficulty: 'Iniciante',
    duration: '1 semana',
    github: '#',
    demo: '#',
    icon: Lightbulb,
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    id: 3,
    title: 'Estação Meteorológica',
    description: 'Estação meteorológica completa com sensores múltiplos e análise de dados.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
    technologies: ['STM32', 'Python', 'SQLite', 'Chart.js'],
    category: 'Sensores',
    difficulty: 'Avançado',
    duration: '3 semanas',
    github: '#',
    demo: '#',
    icon: Cpu,
    color: 'from-green-500 to-green-600'
  },
  {
    id: 4,
    title: 'App de Controle Remoto',
    description: 'Aplicativo mobile para controle remoto de dispositivos eletrônicos via WiFi.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=300&fit=crop',
    technologies: ['React Native', 'Node.js', 'Socket.io', 'ESP32'],
    category: 'Mobile',
    difficulty: 'Intermediário',
    duration: '2 semanas',
    github: '#',
    demo: '#',
    icon: Smartphone,
    color: 'from-purple-500 to-purple-600'
  }
]

const categories = ['Todos', 'IoT', 'Automação', 'Sensores', 'Mobile']

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects = selectedCategory === 'Todos' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Projetos{' '}
            <span className="gradient-text">Pratique</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
          >
            Aprenda fazendo! Explore nossa coleção de projetos práticos que 
            vão desde o básico até sistemas complexos.
          </motion.p>

          {/* Category Filter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className="card group cursor-pointer overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative mb-6 overflow-hidden rounded-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${project.color} text-white flex items-center`}>
                    <project.icon className="h-4 w-4 mr-1" />
                    {project.category}
                  </div>
                </div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-4">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.github}
                      className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200"
                    >
                      <Github className="h-6 w-6 text-gray-800" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.demo}
                      className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200"
                    >
                      <ExternalLink className="h-6 w-6 text-gray-800" />
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    project.difficulty === 'Iniciante' 
                      ? 'bg-green-100 text-green-800'
                      : project.difficulty === 'Intermediário'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {project.difficulty}
                  </span>
                  <span className="text-sm text-gray-500 flex items-center">
                    <Zap className="h-4 w-4 mr-1" />
                    {project.duration}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Tecnologias:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={hoveredProject === project.id ? { opacity: 1, scale: 1 } : { opacity: 0.8, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-primary-100 hover:text-primary-700 transition-colors duration-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.github}
                  className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                >
                  <Github className="h-4 w-4" />
                  <span>Código</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.demo}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Demo</span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Code className="h-8 w-8 text-primary-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">
                Quer Contribuir com um Projeto?
              </h3>
            </div>
            <p className="text-lg text-gray-600 mb-6">
              Tem uma ideia de projeto ou quer compartilhar sua criação? 
              Junte-se à nossa comunidade de desenvolvedores!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Submeter Projeto
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}