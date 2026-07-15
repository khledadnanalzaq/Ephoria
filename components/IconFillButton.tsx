'use client'

interface Props {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  type?: 'button' | 'submit'
}

export default function IconFillButton({ children, href, onClick, variant = 'primary', className = '', type = 'button' }: Props) {
  const baseClasses = `relative inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm overflow-hidden group transition-all duration-700 ${className}`

  const variants: Record<string, string> = {
    primary: 'bg-gradient-to-r from-primary to-primary-light text-dark-card hover:text-white',
    secondary: 'bg-dark-card text-primary-light border-2 border-primary-light hover:text-white',
    outline: 'bg-transparent text-primary-light border-2 border-primary-light hover:text-white',
  }

  const content = (
    <>
      <span className="absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute bottom-0 left-0 right-0 w-full h-0 bg-gradient-to-t from-primary-dark via-primary to-primary-light transition-all duration-[900ms] ease-out group-hover:h-full" />
      </span>
      <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${variants[variant]}`}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={`${baseClasses} ${variants[variant]}`}>
      {content}
    </button>
  )
}
