import { cn } from '@/lib/utils'

type Brand = 'Medicorex' | 'MedCapitalGroup'

const styles: Record<Brand, string> = {
  Medicorex:      'bg-teal/10 text-teal border border-teal/20',
  MedCapitalGroup:'bg-blue/10 text-blue border border-blue/20',
}

export default function BrandBadge({ brand, className }: { brand: Brand; className?: string }) {
  return (
    <span className={cn('tag text-xs', styles[brand], className)}>
      {brand === 'MedCapitalGroup' ? 'MedCapitalGroup' : 'Medicorex'}
    </span>
  )
}
