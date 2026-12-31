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
        company: 'Tgid',
        start: { year: 2025, month: 8 },
        activities: [
            'Desenvolvimento e manutenção de aplicações web em React e TypeScript para diferentes produtos, do protótipo à entrega.',
            'Integração com APIs REST e cache de dados com TanStack Query, evitando requisições desnecessárias e telas de carregamento repetidas.',
            'Testes unitários com Vitest e React Testing Library, e testes end-to-end dos fluxos da aplicação com Playwright.',
            'Introdução de práticas de acessibilidade, com HTML semântico e atributos para leitores de tela.',
            'Criação de hooks personalizados e componentes reutilizáveis, separando a lógica da interface.',
            'Autonomia nas decisões técnicas do front-end e participação ativa em code reviews, trabalhando com metodologias ágeis.',
        ],
        skills: ['React', 'TypeScript', 'TanStack Query', 'Styled Components', 'Vitest', 'React Testing Library', 'Playwright'],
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
