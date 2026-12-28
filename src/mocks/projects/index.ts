import Moby from '../../assets/moby.png';
import TimerPomodoro from '../../assets/timer-pomodoro.png';
import IgniteFeed from '../../assets/ignite-feed.png';
import ToDoList from '../../assets/to-do-list.png';

interface Project {
    id: number;
    name: string;
    origin: string;
    description: string;
    skills: string[];
    img: string;
    linkGit?: string;
    linkWeb?: string;
}

export const projects: Project[] = [
    {
        id: 0,
        name: 'Moby',
        origin: 'Projeto pessoal',
        description: 'App de finanças pessoais para registrar gastos e entradas, definir orçamentos mensais e acompanhar tudo em gráficos.',
        skills: ['React', 'TypeScript', 'Styled Components', 'React Query'],
        img: Moby,
        linkGit: 'https://github.com/pedro-pl/moby',
        linkWeb: 'https://moby-nu.vercel.app/',
    },
    {
        id: 1,
        name: 'Timer Pomodoro',
        origin: 'Curso · Rocketseat',
        description: 'Cronômetro para organizar tarefas com o método Pomodoro, alternando ciclos de foco e pausa.',
        skills: ['React', 'TypeScript', 'Styled Components'],
        img: TimerPomodoro,
        linkGit: 'https://github.com/pedro-pl/timer-pomodoro',
        linkWeb: 'https://timer-pomodoro-omega.vercel.app/',
    },
    {
        id: 2,
        name: 'To-Do List',
        origin: 'Pessoal',
        description: 'Lista de tarefas para criar, concluir e excluir itens, com o estado gerenciado por React Hooks.',
        skills: ['React', 'TypeScript', 'CSS'],
        img: ToDoList,
        linkGit: 'https://github.com/pedro-pl/to-do-list',
        linkWeb: 'https://to-do-list-iota-beige.vercel.app/',
    },
    {
        id: 3,
        name: 'Ignite Feed',
        origin: 'Curso · Rocketseat',
        description: 'Feed de publicações criado para praticar os fundamentos do React: componentes, propriedades e estado.',
        skills: ['React', 'JavaScript', 'CSS'],
        img: IgniteFeed,
        linkGit: 'https://github.com/pedro-pl/IgniteFeed',
        linkWeb: 'https://ignite-feed-silk-omega.vercel.app/',
    },
]
