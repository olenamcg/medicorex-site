import { Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ConfidentialBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 bg-dark/10 text-dark border border-dark/20 text-xs font-gilroy font-700 px-3 py-1 rounded-full',
        className,
      )}
    >
      <Lock size={10} />
      Confidential
    </span>
  )
}
