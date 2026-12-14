export const annualExpenses = [
  { year: 2023, amount: 840 },
  { year: 2024, amount: 1120 },
  { year: 2025, amount: 1480 },
] as const;

export const totalExpenses = annualExpenses.reduce((total, { amount }) => total + amount, 0);

const amountFormat = new Intl.NumberFormat('pl-PL', { useGrouping: 'always' });

export function formatExpense(amount: number) {
  return `${amountFormat.format(amount)} zł`;
}

const [first, middle, last] = annualExpenses;
const observations = [
  `Najmniej wydano w ${first.year} r. - ${formatExpense(first.amount)}.`,
  `W ${last.year} r. wydatki były o ${formatExpense(last.amount - middle.amount)} wyższe niż rok wcześniej.`,
  `Między ${first.year} a ${last.year} r. roczne wydatki wzrosły o ${formatExpense(last.amount - first.amount)}.`,
];

export function pickExpenseObservation(previous: string | null) {
  const choices = observations.filter((observation) => observation !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}
