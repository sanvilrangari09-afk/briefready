import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'

const STATUS_STYLES = {
  Confirmed: {
    container: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    Icon: CheckCircle2,
    label: 'Confirmed',
  },
  Unclear: {
    container: 'bg-amber-50 text-amber-950 border-amber-300',
    Icon: AlertTriangle,
    label: 'Unclear',
  },
  Missing: {
    container: 'bg-rose-50 text-rose-900 border-rose-300',
    Icon: XCircle,
    label: 'Missing',
  },
}

/**
 * Displays item status with colour, icon, AND explicit text label
 * so meaning is always clear without relying on colour alone.
 */
export default function StatusBadge({ status, size = 'sm' }) {
  const config = STATUS_STYLES[status] ?? STATUS_STYLES.Unclear
  const { Icon } = config
  const paddingClass = size === 'xs' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border font-semibold tracking-tight whitespace-nowrap ${paddingClass} ${config.container}`}
    >
      <Icon className={size === 'xs' ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  )
}
