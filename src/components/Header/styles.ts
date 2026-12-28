import styled from 'styled-components';
import { fonts, media } from '../../styles/media';
import { Button, IconButton } from '../Button';

export const Container = styled.header<{ $solid: boolean }>`
    position: sticky;
    top: 0;
    z-index: 10;
    border-bottom: 1px solid ${props => props.$solid ? props.theme['border'] : 'transparent'};
    background: ${props => props.$solid
        ? `color-mix(in srgb, ${props.theme['background']} 85%, transparent)`
        : 'transparent'};
    backdrop-filter: ${props => props.$solid ? 'blur(14px)' : 'none'};
    transition: background-color 0.2s, border-color 0.2s;
`

export const Content = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1120px;
    height: 68px;
    margin: 0 auto;
    padding: 0 40px;

    ${media.tablet} {
        padding: 0 20px;
    }
`

export const Brand = styled.a`
    display: flex;
    align-items: center;
    gap: 10px;

    span {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 8px;
        background: ${props => props.theme['text']};
        color: ${props => props.theme['background']};
        font-family: ${fonts.mono};
        font-size: 11.5px;
        font-weight: 500;
        letter-spacing: 0.02em;
    }

    strong {
        font-weight: 600;
        letter-spacing: -0.01em;
    }

    ${media.phone} {
        strong {
            display: none;
        }
    }
`

export const Navbar = styled.nav`
    display: flex;
    gap: 2px;
    padding: 4px;
    border: 1px solid ${props => props.theme['border']};
    border-radius: 999px;

    a {
        padding: 6px 14px;
        border-radius: 999px;
        color: ${props => props.theme['text-muted']};
        font-size: 14px;
        transition: background-color 0.2s, color 0.2s;

        &:hover {
            color: ${props => props.theme['text']};
        }

        &[aria-current] {
            background: ${props => props.theme['surface']};
            color: ${props => props.theme['text']};
        }
    }

    ${media.tablet} {
        display: none;
    }
`

export const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`

export const DownloadButton = styled(Button)`
    ${media.tablet} {
        display: none;
    }
`

export const MenuButton = styled(IconButton)`
    display: none;

    ${media.tablet} {
        display: inline-flex;
    }
`

export const MobileMenu = styled.nav`
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    padding: 8px 20px 24px;
    border-bottom: 1px solid ${props => props.theme['border']};
    background: ${props => props.theme['background']};

    > a:not(:last-child) {
        padding: 14px 0;
        border-bottom: 1px solid ${props => props.theme['border']};
        font-weight: 500;
    }

    > a:last-child {
        margin-top: 20px;
    }

    ${media.tablet} {
        display: flex;
    }
`
