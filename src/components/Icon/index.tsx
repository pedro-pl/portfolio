import styled from 'styled-components';

import arrowRight from '../../assets/icons/arrow-right.svg';
import arrowUp from '../../assets/icons/arrow-up.svg';
import arrowUpRight from '../../assets/icons/arrow-up-right.svg';
import close from '../../assets/icons/close.svg';
import copy from '../../assets/icons/copy.svg';
import download from '../../assets/icons/download.svg';
import github from '../../assets/icons/github.svg';
import githubSm from '../../assets/icons/github-sm.svg';
import linkedin from '../../assets/icons/linkedin.svg';
import linkedinSm from '../../assets/icons/linkedin-sm.svg';
import mail from '../../assets/icons/mail.svg';
import menu from '../../assets/icons/menu.svg';
import moon from '../../assets/icons/moon.svg';
import sun from '../../assets/icons/sun.svg';
import whatsapp from '../../assets/icons/whatsapp.svg';

const icons = {
    'arrow-right': { src: arrowRight, size: 16 },
    'arrow-up': { src: arrowUp, size: 15 },
    'arrow-up-right': { src: arrowUpRight, size: 15 },
    'close': { src: close, size: 18 },
    'copy': { src: copy, size: 16 },
    'download': { src: download, size: 16 },
    'github': { src: github, size: 18 },
    'github-sm': { src: githubSm, size: 16 },
    'linkedin': { src: linkedin, size: 18 },
    'linkedin-sm': { src: linkedinSm, size: 16 },
    'mail': { src: mail, size: 18 },
    'menu': { src: menu, size: 18 },
    'moon': { src: moon, size: 18 },
    'sun': { src: sun, size: 18 },
    'whatsapp': { src: whatsapp, size: 16 },
}

interface IconProps {
    name: keyof typeof icons;
}

// O SVG entra como máscara para herdar a cor do texto e acompanhar o tema.
const Mask = styled.span<{ $src: string; $size: number }>`
    display: inline-block;
    flex-shrink: 0;
    width: ${props => props.$size}px;
    height: ${props => props.$size}px;
    background: currentColor;
    mask: url("${props => props.$src}") center / contain no-repeat;
`

export function Icon({ name }: IconProps) {
    const { src, size } = icons[name];

    return <Mask $src={src} $size={size} aria-hidden="true" />
}
