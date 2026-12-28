import styled, { keyframes } from 'styled-components';
import { fonts, media } from '../../../styles/media';

export const Container = styled.section`
    padding: 136px 0 131px;

    ${media.tablet} {
        padding: 64px 0 72px;
    }
`

export const Profile = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px 16px;

    strong {
        display: block;
        font-weight: 600;
        line-height: 1.3;
    }

    p {
        color: ${props => props.theme['text-muted']};
        font-size: 14px;
        line-height: 1.3;
    }
`

export const Avatar = styled.span`
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border: 1px solid ${props => props.theme['border-strong']};
    border-radius: 50%;
    background: ${props => props.theme['surface-alt']};
    color: ${props => props.theme['text-muted']};
    font-family: ${fonts.mono};
    font-size: 14px;
`

const pulse = keyframes`
    from {
        transform: scale(1);
        opacity: 0.5;
    }

    70%, to {
        transform: scale(2.6);
        opacity: 0;
    }
`

export const Status = styled.span`
    position: relative;
    margin-left: 8px;
    padding: 6px 12px 6px 26px;
    border: 1px solid ${props => props.theme['border']};
    border-radius: 999px;
    background: ${props => props.theme['surface']};
    color: ${props => props.theme['text-muted']};
    font-size: 13px;
    line-height: 1.6;

    &::before, &::after {
        content: '';
        position: absolute;
        top: calc(50% - 4px);
        left: 10px;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: ${props => props.theme['success']};
    }

    &::after {
        opacity: 0;
        animation: ${pulse} 2.4s ease-out infinite;
    }

    ${media.phone} {
        margin-left: 0;
    }
`

export const Title = styled.h1`
    max-width: 880px;
    margin-top: 40px;
    font-size: clamp(41.6px, 7.6vw, 84px);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.045em;

    em {
        color: ${props => props.theme['accent']};
        font-family: ${fonts.serif};
        font-size: 1.06em;
        font-weight: 400;
        line-height: 0.94;
        letter-spacing: -0.02em;
    }

    ${media.tablet} {
        margin-top: 28px;
    }
`

export const Lead = styled.p`
    max-width: 687px;
    margin-top: 32px;
    color: ${props => props.theme['text-muted']};
    font-size: 19.2px;
    line-height: 1.65;

    strong {
        color: ${props => props.theme['text']};
        font-weight: 500;
    }

    ${media.tablet} {
        margin-top: 24px;
        font-size: 16.8px;
    }
`

export const Actions = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 44px;

    ${media.tablet} {
        margin-top: 32px;
    }

    ${media.phone} {
        > a:nth-of-type(-n + 2) {
            flex-grow: 1;
        }
    }
`

export const Divider = styled.span`
    width: 1px;
    height: 24px;
    margin: 0 6px;
    background: ${props => props.theme['border-strong']};

    ${media.phone} {
        display: none;
    }
`
