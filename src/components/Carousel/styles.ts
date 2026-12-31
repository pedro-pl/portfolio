import styled, { css } from 'styled-components';
import { media } from '../../styles/media';

// Fica sobre a barra da janela (24px), para não cobrir a imagem.
export const Dots = styled.div`
    display: flex;
    align-self: flex-end;
    height: 24px;
    margin-top: -24px;
    padding-right: 4px;
`

export const Dot = styled.button`
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border: 0;
    background: none;

    &:focus-visible {
        outline-offset: -3px;
    }

    &::before {
        content: '';
        width: 7px;
        height: 7px;
        border-radius: 4px;
        background: ${props => props.theme['border-strong']};
        transition: width 0.2s, background-color 0.2s;
    }

    &:hover::before {
        background: ${props => props.theme['text-subtle']};
    }

    &[aria-current="true"]::before {
        width: 16px;
        background: ${props => props.theme['accent']};
    }
`

export const Viewport = styled.div`
    position: relative;
    flex: 1;
    min-height: 0;
`

export const Track = styled.div`
    display: flex;
    height: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }

    @media (prefers-reduced-motion: reduce) {
        scroll-behavior: auto;
    }
`

export const Slide = styled.div`
    display: flex;
    flex: 0 0 100%;
    flex-direction: column;
    min-width: 0;
    height: 100%;
    border: 0;
    background: none;
    scroll-snap-align: start;
    scroll-snap-stop: always;

    &:is(button) {
        cursor: zoom-in;
    }

    &:focus-visible {
        outline-offset: -3px;
    }
`

export const Arrow = styled.button<{ $side: 'left' | 'right' }>`
    position: absolute;
    top: 50%;
    ${props => props.$side}: 10px;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 1px solid ${props => props.theme['border-strong']};
    border-radius: 50%;
    background: ${props => props.theme['surface']};
    color: ${props => props.theme['text']};
    transform: translateY(-50%) ${props => props.$side === 'left' ? 'rotate(180deg)' : ''};
    transition: border-color 0.2s, color 0.2s;

    &:hover {
        border-color: ${props => props.theme['accent']};
        color: ${props => props.theme['accent']};
    }
`

export const Container = styled.div<{ $fullscreen: boolean }>`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;

    ${props => props.$fullscreen && css`
        ${Dots} {
            order: 1;
            align-self: center;
            margin: 12px 0 20px;
            padding: 0;
        }

        ${Slide} {
            align-items: center;
            justify-content: center;
            padding: 0 20px;

            ${media.phone} {
                padding: 0;
            }
        }

        img {
            display: block;
            max-width: 100%;
            max-height: 100%;
            border: 1px solid ${props.theme['border']};
            border-radius: 10px;
        }
    `}
`
