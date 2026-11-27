import { motion } from 'framer-motion'

type Props = { headers: string[]; rows: string[][]; compact?: boolean; correct?: boolean; highlight?: boolean }
export function TableView({ headers, rows, compact = false, correct = false, highlight = false }: Props) {
  return <div className={`table-wrap ${compact ? 'compact-table' : ''}`}><table><thead><tr>{headers.map((cell, index) => <th key={`${cell}-${index}`}>{cell}{index === 0 && <span className="key-mark">⌑</span>}</th>)}</tr></thead><tbody>{rows.map((row, ri) => <motion.tr key={`${ri}-${row.join('-')}`} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ri * .055 }}>{row.map((cell, ci) => <td key={`${ri}-${ci}`} className={`${highlight && ci === row.length - 1 ? 'cell-error' : ''} ${correct ? 'cell-correct' : ''}`}>{cell}</td>)}</motion.tr>)}</tbody></table></div>
}
