'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { 
  Clock, 
  Users, 
  Star, 
  ArrowRight,
  Play,
  CheckCircle,
  Zap
} from 'lucide-react'

const courses = [
  {
    id: 1,
    title: 'Eletrônica Básica',
    description: 'Fundamentos da eletrônica, componentes básicos e circuitos simples.',
    duration: '8 semanas',
    students: 1250,
    rating: 4.9,
    price: 'R$ 199',
    originalPrice: 'R$ 299',
    level: 'Iniciante',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=300&fit=crop',
    features: [
      'Componentes básicos',
      'Lei de Ohm',
      'Circuitos em série e paralelo',
      'Multímetro e instrumentos',
      'Projetos práticos'
    ],
    popular: true
  },
  {
    id: 2,
    title: 'Arduino Completo',
    description: 'Domine o Arduino do zero ao avançado com projetos práticos.',
    duration: '12 semanas',
    students: 2100,
    rating: 4.8,
    price: 'R$ 299',
    originalPrice: 'R$ 399',
    level: 'Intermediário',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
    features: [
      'Programação Arduino',
      'Sensores e atuadores',
      'Comunicação serial',
      'Projetos IoT',
      'Certificação final'
    ],
    popular: false
  },
  {
    id: 3,
    title: 'Microcontroladores Avançados',
    description: 'ESP32, STM32 e desenvolvimento de sistemas embarcados.',
    duration: '16 semanas',
    students: 850,
    rating: 4.9,
    price: 'R$ 399',
    originalPrice: 'R$ 499',
    level: 'Avançado',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=300&fit=crop',
    features: [
      'ESP32 e WiFi',
      'STM32 ARM Cortex',
      'RTOS e FreeRTOS',
      'Projetos industriais',
      'Portfolio profissional'
    ],
    popular: false
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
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

export default function Courses() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="courses" className="section-padding bg-white">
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
            Nossos{' '}
            <span className="gradient-text">Cursos</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Cursos estruturados para todos os níveis, desde iniciantes até profissionais 
            que querem se especializar em eletrônica moderna.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {courses.map((course) => (
            <motion.div
              key={course.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              onHoverStart={() => setHoveredCard(course.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className={`card relative overflow-hidden group cursor-pointer ${
                course.popular ? 'ring-2 ring-primary-500' : ''
              }`}
            >
              {course.popular && (
                <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                  <Zap className="h-4 w-4 mr-1" />
                  Popular
                </div>
              )}

              {/* Course Image */}
              <div className="relative mb-6 overflow-hidden rounded-lg">
                <Image
                  src={course.image}
                  alt={course.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Play className="h-12 w-12 text-white" />
                </div>
              </div>

              {/* Course Info */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.level === 'Iniciante' 
                      ? 'bg-green-100 text-green-800'
                      : course.level === 'Intermediário'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {course.level}
                  </span>
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="ml-1 text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
              </div>

              {/* Course Features */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">O que você vai aprender:</h4>
                <ul className="space-y-2">
                  {course.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={hoveredCard === course.id ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Course Stats */}
              <div className="flex items-center justify-between mb-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {course.duration}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {course.students.toLocaleString()} alunos
                </div>
              </div>

              {/* Price and CTA */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-primary-600">{course.price}</span>
                  <span className="text-sm text-gray-500 line-through ml-2">{course.originalPrice}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Inscrever-se</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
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
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Temos cursos personalizados e workshops sob demanda. 
              Entre em contato conosco!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Ver Todos os Cursos
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}