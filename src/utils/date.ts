import type { YearMonth } from '../mocks/experiences';

const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export function formatYearMonth({ year, month }: YearMonth) {
    return `${months[month - 1]} ${year}`;
}

/** Tempo entre dois meses, contando o primeiro e o último (ex.: "1 ano e 3 meses"). */
export function formatDuration(start: YearMonth, end?: YearMonth) {
    const now = new Date();
    const { year, month } = end ?? { year: now.getFullYear(), month: now.getMonth() + 1 };
    const total = (year - start.year) * 12 + (month - start.month) + 1;
    const years = Math.floor(total / 12);
    const rest = total % 12;

    return [
        years > 0 && `${years} ${years === 1 ? 'ano' : 'anos'}`,
        rest > 0 && `${rest} ${rest === 1 ? 'mês' : 'meses'}`,
    ].filter(Boolean).join(' e ');
}
