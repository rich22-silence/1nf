export type Tab = 'accueil' | 'laboratoire' | 'quiz'
export type Developer = { name: string; role: string; color: string; initials: string; verdict: 'wrong' | 'right'; description: string; headers: string[]; rows: string[][] }
export type QuizItem = { question: string; options: string[]; answer: number; explanation: string }
export type LabProposal = { headers: string[]; rows: string[][]; verdict: 'wrong' | 'right'; description: string; problemColumns?: number[] }
export type LabExample = { id: string; icon: string; category: string; title: string; subtitle: string; brief: string; tableName: string; terminal: string; solution: string; proposals: LabProposal[] }
