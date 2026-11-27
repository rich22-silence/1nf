export function ProgressBar({ value, max }: { value: number; max: number }) {
  return <div className="progress-track" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label="Progression du quiz"><span style={{ width: `${(value / max) * 100}%` }} /></div>
}
