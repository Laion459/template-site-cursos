'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Zap, 
  BookOpen, 
  Users, 
  Award, 
  Code, 
  Lightbulb,
  Target,
  Clock
} from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Cursos Interativos',
    description: 'Aprenda através de conteúdo prático e exercícios hands-on que simulam situações reais.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Code,
    title: 'Projetos Práticos',
    description: 'Desenvolva projetos reais desde o básico até sistemas complexos com Arduino e microcontroladores.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Users,
    title: 'Comunidade Ativa',
    description: 'Conecte-se com outros estudantes e profissionais para trocar experiências e conhecimento.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Award,
    title: 'Certificações',
    description: 'Receba certificados reconhecidos pela indústria ao completar nossos cursos.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Lightbulb,
    title: 'Inovação Constante',
    description: 'Mantenha-se atualizado com as últimas tecnologias e tendências da eletrônica.',
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    icon: Target,
    title: 'Objetivos Claros',
    description: 'Cada curso tem objetivos bem definidos para maximizar seu aprendizado.',
    color: 'from-red-500 to-red-600'
  }
]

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

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="section-padding bg-gray-50">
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
            Por que escolher{' '}
            <span className="gradient-text">Electrons Amaestrados</span>?
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Oferecemos uma experiência de aprendizado única que combina teoria sólida 
            com prática intensiva, preparando você para os desafios reais da eletrônica.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="card group cursor-pointer"
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${feature.color} mr-4 group-hover:scale-110 transition-transform duration-200`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Clock className="h-8 w-8 text-primary-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">
                Aprenda no Seu Ritmo
              </h3>
            </div>
            <p className="text-lg text-gray-600 mb-6">
              Nossos cursos são projetados para se adaptar ao seu cronograma. 
              Estude quando e onde quiser, com acesso vitalício ao conteúdo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
                <div className="text-gray-600">Acesso Contínuo</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">100%</div>
                <div className="text-gray-600">Online</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">∞</div>
                <div className="text-gray-600">Suporte</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}