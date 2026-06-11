import { cn } from '@/lib/utils'
import { User } from 'lucide-react'

interface Props {
  className?: string
  label?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizes = {
  sm:  'w-16 h-16',
  md:  'w-24 h-24',
  lg:  'w-32 h-32',
  xl:  'w-48 h-48',
}

export default function PhotoPlaceholder({ className, label = 'Add photo here', size = 'md' }: Props) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400',
        sizes[size],
        className,
      )}
    >
      <User size={size === 'xl' ? 36 : size === 'lg' ? 28 : 20} className="mb-1" />
      <span className="text-xs text-center px-1 leading-tight">{label}</span>
    </div>
  )
}
