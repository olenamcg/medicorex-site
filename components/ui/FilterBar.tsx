'use client'
import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FilterOption {
  value: string
  label: string
}

export interface FilterGroup {
  key: string
  label: string
  options: (string | FilterOption)[]
  multiSelect?: boolean
}

interface Props {
  groups: FilterGroup[]
  onChange: (filters: Record<string, string[]>) => void
}

function getLabel(opt: string | FilterOption) {
  return typeof opt === 'string' ? opt : opt.label
}
function getValue(opt: string | FilterOption) {
  return typeof opt === 'string' ? opt : opt.value
}

export default function FilterBar({ groups, onChange }: Props) {
  const [active, setActive] = useState<Record<string, string[]>>({})
  const [open, setOpen]     = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const toggle = (key: string, value: string, multiSelect?: boolean) => {
    const next = { ...active }
    const current = next[key] ?? []

    if (multiSelect) {
      if (current.includes(value)) {
        const filtered = current.filter(v => v !== value)
        if (filtered.length) next[key] = filtered
        else delete next[key]
      } else {
        next[key] = [...current, value]
      }
    } else {
      if (current[0] === value) delete next[key]
      else next[key] = [value]
      setOpen(null)
    }

    setActive(next)
    onChange(next)
  }

  const reset = () => { setActive({}); onChange({}) }

  const totalActive = Object.values(active).flat().length

  return (
    <div ref={ref} className="flex flex-wrap items-center gap-2">
      {groups.map((g) => {
        const selected = active[g.key] ?? []
        const isActive = selected.length > 0
        const buttonLabel = isActive
          ? g.multiSelect
            ? `${g.label} (${selected.length})`
            : selected[0]
          : g.label

        return (
          <div key={g.key} className="relative">
            <button
              onClick={() => setOpen(open === g.key ? null : g.key)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-gilroy font-600 border transition-all',
                isActive
                  ? 'bg-blue text-white border-blue'
                  : 'bg-white text-dark border-gray-200 hover:border-blue/40',
              )}
            >
              {buttonLabel}
              <ChevronDown size={13} className={cn('transition-transform flex-shrink-0', open === g.key && 'rotate-180')} />
            </button>

            {open === g.key && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-30 min-w-[200px]">
                {g.options.map((opt) => {
                  const val = getValue(opt)
                  const lbl = getLabel(opt)
                  const checked = selected.includes(val)
                  return (
                    <button
                      key={val}
                      onClick={() => toggle(g.key, val, g.multiSelect)}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-sm font-gilroy font-600 hover:bg-offwhite transition-colors flex items-center gap-2.5',
                        checked ? 'text-blue' : 'text-dark',
                      )}
                    >
                      {g.multiSelect && (
                        <span className={cn(
                          'w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors',
                          checked ? 'bg-blue border-blue' : 'border-gray-300',
                        )}>
                          {checked && <Check size={11} className="text-white" strokeWidth={3} />}
                        </span>
                      )}
                      {lbl}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {totalActive > 0 && (
        <button onClick={reset} className="text-xs text-dark/50 hover:text-dark font-gilroy font-600 px-2 py-1 transition-colors">
          Clear all
        </button>
      )}
    </div>
  )
}
