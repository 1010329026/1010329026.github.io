interface MaterialIconProps {
  name: string
  className?: string
}

function MaterialIcon({ name, className = '' }: MaterialIconProps) {
  return (
    <span className={`material-symbols-outlined ${className}`}>{name}</span>
  )
}

export default MaterialIcon
