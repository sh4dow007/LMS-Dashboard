export function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={`card ${className || ''}`}>{children}</div>
}
export function CardHeader({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={`px-6 pt-6 ${className || ''}`}>{children}</div>
}
export function CardBody({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={`px-6 pb-6 ${className || ''}`}>{children}</div>
}
