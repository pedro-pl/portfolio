interface StackGroup {
    id: number;
    title: string;
    description: string;
    skills: string[];
    highlight?: boolean;
}

export const stack: StackGroup[] = [
    {
        id: 0,
        title: 'Principal',
        description: 'O que uso todos os dias no trabalho.',
        skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Styled Components', 'React Query'],
        highlight: true,
    },
    {
        id: 1,
        title: 'Fluxo de trabalho',
        description: 'Como eu entrego junto com o time.',
        skills: ['Git', 'GitHub', 'APIs REST', 'Scrum', 'Code review', 'Design responsivo'],
    },
]
