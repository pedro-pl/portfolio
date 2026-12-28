export interface YearMonth {
    year: number;
    month: number;
}

interface Experience {
    id: number;
    role: string;
    company: string;
    start: YearMonth;
    end?: YearMonth;
    activities: string[];
    skills: string[];
}

export const experiences: Experience[] = [
    {
        id: 0,
        role: 'Desenvolvedor Front-end',
        company: 'TGID',
        start: { year: 2025, month: 8 },
        activities: [
            'Desenvolvimento e manutenção de aplicações web em React e TypeScript para diferentes produtos, do protótipo à entrega.',
            'Criação de componentes reutilizáveis com Styled Components e participação em redesigns de telas existentes.',
            'Integração com APIs REST e gerenciamento de dados do servidor com React Query.',
            'Autonomia nas decisões técnicas do front-end e participação ativa em code reviews, trabalhando com metodologias ágeis.',
        ],
        skills: ['React', 'TypeScript', 'React Query', 'Styled Components'],
    },
    {
        id: 1,
        role: 'Estagiário de Desenvolvimento Front-end',
        company: 'Accenture Brasil',
        start: { year: 2022, month: 8 },
        end: { year: 2023, month: 10 },
        activities: [
            'Desenvolvimento de aplicações web com React, JavaScript, TypeScript e CSS.',
            'Integração com APIs REST e consumo de dados dinâmicos.',
            'Implementação de interfaces a partir dos protótipos do time de design, garantindo consistência visual e funcional.',
            'Versionamento com Git e GitHub, participação em code reviews e trabalho com metodologia ágil (Scrum).',
        ],
        skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'Git'],
    },
]
