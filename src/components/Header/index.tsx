import { useContext, useEffect, useRef, useState } from 'react';
import { Context } from '../../contexts/Context';
import { sections } from '../../mocks/links';
import { useActiveSection } from '../../utils/useActiveSection';
import { Button, IconButton } from '../Button';
import { Icon } from '../Icon';
import { Actions, Brand, Container, Content, DownloadButton, MenuButton, MobileMenu, Navbar } from './styles';
import cv from '../../assets/Curriculo_Pedro_Lucas.pdf';

export function Header() {
    const { themeColor, handleChangeColorTheme } = useContext(Context);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const activeSection = useActiveSection();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 0);

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        const handleClickOutside = (event: MouseEvent) => {
            if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false);
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <Container ref={headerRef} $solid={isScrolled || isOpen}>
            <Content>
                <Brand href="#inicio" aria-label="Pedro Lucas, voltar ao início">
                    <span>PL</span>
                    <strong>Pedro Lucas</strong>
                </Brand>

                <Navbar aria-label="Principal">
                    {sections.map(({ id, label }) => (
                        <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'true' : undefined}>
                            {label}
                        </a>
                    ))}
                </Navbar>

                <Actions>
                    <IconButton
                        as="button"
                        type="button"
                        $size={40}
                        onClick={handleChangeColorTheme}
                        aria-label={themeColor === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
                    >
                        <Icon name={themeColor === 'dark' ? 'sun' : 'moon'} />
                    </IconButton>

                    <DownloadButton href={cv} download $small>
                        Baixar CV <Icon name="download" />
                    </DownloadButton>

                    <MenuButton
                        as="button"
                        type="button"
                        $size={40}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
                        aria-expanded={isOpen}
                        aria-controls="menu-mobile"
                    >
                        <Icon name={isOpen ? 'close' : 'menu'} />
                    </MenuButton>
                </Actions>
            </Content>

            {isOpen && (
                <MobileMenu id="menu-mobile" aria-label="Menu">
                    {sections.map(({ id, label }) => (
                        <a key={id} href={`#${id}`} onClick={() => setIsOpen(false)}>{label}</a>
                    ))}

                    <Button href={cv} download onClick={() => setIsOpen(false)}>
                        Baixar CV <Icon name="download" />
                    </Button>
                </MobileMenu>
            )}
        </Container>
    )
}
