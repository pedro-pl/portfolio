import type { CarouselImage } from '../../components/Carousel';
import MobyDashboard from '../../assets/moby/dashboard.png';
import MobyMovements from '../../assets/moby/movements.png';
import MobySettings from '../../assets/moby/settings.png';
import MobyLogin from '../../assets/moby/login.png';
import MobyRegister from '../../assets/moby/register.png';
import TimerPomodoro from '../../assets/timer-pomodoro.png';
import IgniteFeed from '../../assets/ignite-feed.png';
import ToDoList from '../../assets/to-do-list.png';

interface Project {
    id: number;
    name: string;
    origin: string;
    description: string;
    skills: string[];
    images: CarouselImage[];
    linkGit?: string;
    linkWeb?: string;
}

export const projects: Project[] = [
    {
        id: 0,
        name: 'Moby',
        origin: 'Projeto pessoal',
        description: 'App de finanças pessoais para registrar gastos e entradas, definir orçamentos mensais e acompanhar tudo em gráficos.',
        skills: ['React', 'TypeScript', 'Styled Components', 'TanStack Query', 'Firebase'],
        images: [
            { src: MobyDashboard, alt: 'Painel do Moby com resumo do mês e gráficos' },
            { src: MobyMovements, alt: 'Lista de movimentações do Moby' },
            { src: MobySettings, alt: 'Configurações do Moby' },
            { src: MobyLogin, alt: 'Tela de login do Moby' },
            { src: MobyRegister, alt: 'Tela de cadastro do Moby' },
        ],
        linkGit: 'https://github.com/pedro-pl/moby',
        linkWeb: 'https://moby-nu.vercel.app/',
    },
    {
        id: 1,
        name: 'Timer Pomodoro',
        origin: 'Curso · Rocketseat',
        description: 'Cronômetro para organizar tarefas com o método Pomodoro, alternando ciclos de foco e pausa.',
        skills: ['React', 'TypeScript', 'Styled Components'],
        images: [{ src: TimerPomodoro, alt: 'Tela do projeto Timer Pomodoro' }],
        linkGit: 'https://github.com/pedro-pl/timer-pomodoro',
        linkWeb: 'https://timer-pomodoro-omega.vercel.app/',
    },
    {
        id: 2,
        name: 'To-Do List',
        origin: 'Pessoal',
        description: 'Lista de tarefas para criar, concluir e excluir itens, com o estado gerenciado por React Hooks.',
        skills: ['React', 'TypeScript', 'CSS'],
        images: [{ src: ToDoList, alt: 'Tela do projeto To-Do List' }],
        linkGit: 'https://github.com/pedro-pl/to-do-list',
        linkWeb: 'https://to-do-list-iota-beige.vercel.app/',
    },
    {
        id: 3,
        name: 'Ignite Feed',
        origin: 'Curso · Rocketseat',
        description: 'Feed de publicações criado para praticar os fundamentos do React: componentes, propriedades e estado.',
        skills: ['React', 'JavaScript', 'CSS'],
        images: [{ src: IgniteFeed, alt: 'Tela do projeto Ignite Feed' }],
        linkGit: 'https://github.com/pedro-pl/IgniteFeed',
        linkWeb: 'https://ignite-feed-silk-omega.vercel.app/',
    },
]
