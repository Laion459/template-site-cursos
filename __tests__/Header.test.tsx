import { render, screen, fireEvent } from '@testing-library/react'
import Header from '@/components/Header'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    header: ({ children, ...props }: any) => <header {...props}>{children}</header>,
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

// Mock lucide-react
jest.mock('lucide-react', () => ({
  Menu: () => <div data-testid="menu-icon" />,
  X: () => <div data-testid="x-icon" />,
  Zap: () => <div data-testid="zap-icon" />,
}))

describe('Header Component', () => {
  beforeEach(() => {
    // Mock window.scrollTo
    Object.defineProperty(window, 'scrollTo', {
      value: jest.fn(),
      writable: true
    })
  })

  it('renders header with logo and navigation', () => {
    render(<Header />)
    
    expect(screen.getByText('Electrons Amaestrados')).toBeInTheDocument()
    expect(screen.getByText('Início')).toBeInTheDocument()
    expect(screen.getByText('Sobre')).toBeInTheDocument()
    expect(screen.getByText('Cursos')).toBeInTheDocument()
    expect(screen.getByText('Projetos')).toBeInTheDocument()
    expect(screen.getByText('Contato')).toBeInTheDocument()
  })

  it('renders mobile menu button', () => {
    render(<Header />)
    
    expect(screen.getByTestId('menu-icon')).toBeInTheDocument()
  })

  it('toggles mobile menu when button is clicked', () => {
    render(<Header />)
    
    const menuButton = screen.getByTestId('menu-icon').closest('button')
    expect(menuButton).toBeInTheDocument()
    
    fireEvent.click(menuButton!)
    
    expect(screen.getByTestId('x-icon')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Header />)
    
    expect(screen.getByText('Começar Agora')).toBeInTheDocument()
  })

  it('has proper navigation structure', () => {
    render(<Header />)
    
    const navigation = screen.getByRole('navigation')
    expect(navigation).toBeInTheDocument()
  })
})