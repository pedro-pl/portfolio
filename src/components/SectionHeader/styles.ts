import styled from 'styled-components';
import { fonts, media } from '../../styles/media';

export const Container = styled.header`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
    margin-bottom: 56px;

    ${media.tablet} {
        margin-bottom: 36px;
    }

    ${media.phone} {
        flex-direction: column;
        align-items: flex-start;
    }
`

export const Eyebrow = styled.p`
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${props => props.theme['text-subtle']};
    font-family: ${fonts.mono};
    font-size: 12.5px;
    line-height: 20px;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    span {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        color: ${props => props.theme['accent']};

        &::after {
            content: '';
            width: 18px;
            height: 1px;
            background: ${props => props.theme['border-strong']};
        }
    }
`

export const Title = styled.h2`
    margin-top: 14px;
    font-size: clamp(32px, 4.6vw, 48px);
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.035em;
`

export const Accent = styled.em`
    color: ${props => props.theme['accent']};
    font-family: ${fonts.serif};
    font-size: 1.08em;
    font-weight: 400;
    font-style: italic;
    letter-spacing: -0.01em;
    white-space: nowrap;
`
