import { useEffect, useState } from 'react';
import { sections } from '../mocks/links';

/** Id da última seção cujo topo já passou do primeiro terço da tela. */
export function useActiveSection() {
    const [active, setActive] = useState(sections[0].id);

    useEffect(() => {
        const handleScroll = () => {
            const { scrollHeight } = document.documentElement;
            const isAtEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
            const passed = sections.filter(({ id }) => {
                const element = document.getElementById(id);

                return element && element.getBoundingClientRect().top <= window.innerHeight / 3;
            });

            const current = isAtEnd ? sections[sections.length - 1] : passed[passed.length - 1] ?? sections[0];

            setActive(current.id);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    return active;
}
