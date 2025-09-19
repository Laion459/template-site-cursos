import { render, screen } from '@testing-library/react'
import Hero from '@/components/Hero'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
}))

// Mock lucide-react
jest.mock('lucide-react', () => ({
  ArrowRight: () => <div data-testid="arrow-right-icon" />,
  Play: () => <div data-testid="play-icon" />,
  Users: () => <div data-testid="users-icon" />,
  Award: () => <div data-testid="award-icon" />,
  BookOpen: () => <div data-testid="book-icon" />,
}))

describe('Hero Component', () => {
  it('renders main heading', () => {
    render(<Hero />)
    
    expect(screen.getByText(/Domine a/)).toBeInTheDocument()
    expect(screen.getByText(/Eletrônica/)).toBeInTheDocument()
    expect(screen.getByText(/de Forma Prática/)).toBeInTheDocument()
  })

  it('renders description text', () => {
    render(<Hero />)
    
    expect(screen.getByText(/Aprenda eletrônica através de projetos reais/)).toBeInTheDocument()
  })

  it('renders CTA buttons', () => {
    render(<Hero />)
    
    expect(screen.getByText('Começar Agora')).toBeInTheDocument()
    expect(screen.getByText('Ver Demo')).toBeInTheDocument()
  })

  it('renders stats section', () => {
    render(<Hero />)
    
    expect(screen.getByText('10K+')).toBeInTheDocument()
    expect(screen.getByText('Estudantes Ativos')).toBeInTheDocument()
    expect(screen.getByText('50+')).toBeInTheDocument()
    expect(screen.getByText('Cursos Disponíveis')).toBeInTheDocument()
    expect(screen.getByText('200+')).toBeInTheDocument()
    expect(screen.getByText('Projetos Práticos')).toBeInTheDocument()
  })

  it('has proper section structure', () => {
    render(<Hero />)
    
    const section = document.querySelector('section')
    expect(section).toBeInTheDocument()
  })
})