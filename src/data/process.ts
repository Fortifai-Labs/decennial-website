// The five-step process. The only numbered sequence on the site.

export interface ProcessStep {
  n: number
  text: string
  /** Bar and numeral color: a neutral ramp that darkens from grey (step 1) to ink (step 4).
   *  It starts dark enough that every numeral is at least 3:1 on the grey band.
   *  Step 5 is the gold one: its bar is gold (set in Process.css) and its numeral stays ink,
   *  because gold on a light band cannot reach 3:1. */
  color: string
}

export const processCopy = {
  title: 'Our process',
}

export const steps: ProcessStep[] = [
  { n: 1, text: 'Identify a worthy challenge', color: '#88888e' },
  { n: 2, text: 'Deeply analyze the contributing issues', color: '#66656c' },
  { n: 3, text: 'Recruit the ecosystem', color: '#44424a' },
  { n: 4, text: 'Formalize the optimal solution', color: '#1d1a20' },
  { n: 5, text: 'Execute relentlessly', color: '#1d1a20' },
]
