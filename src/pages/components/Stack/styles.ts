import styled, { css } from 'styled-components';
import { fonts, media } from '../../../styles/media';

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;

    ${media.tablet} {
        grid-template-columns: minmax(0, 1fr);
    }
`

export const Card = styled.div<{ $highlight?: boolean }>`
    padding: 28px;
    border: 1px solid ${props => props.theme['border']};
    border-radius: 20px;
    background: ${props => props.theme['surface']};

    h3 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-family: ${fonts.mono};
        font-size: 12.5px;
        font-weight: 400;
        line-height: 20px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    p {
        margin-top: 6px;
        color: ${props => props.theme['text-subtle']};
        font-size: 14px;
    }

    ul {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 20px;
    }

    li {
        padding: 6px 12px;
        border: 1px solid ${props => props.theme['border']};
        border-radius: 999px;
        background: ${props => props.theme['surface-alt']};
        font-size: 14px;
        white-space: nowrap;
    }

    ${props => props.$highlight && css`
        grid-column: 1 / -1;
        border-color: color-mix(in srgb, ${props.theme['accent']} 35%, ${props.theme['border']});
        background:
            radial-gradient(120% 80% at 0 0, ${props.theme['accent-soft']}, transparent 60%),
            ${props.theme['surface']};

        h3::before {
            content: '';
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: ${props.theme['accent']};
        }

        li {
            border-color: color-mix(in srgb, ${props.theme['accent']} 22%, ${props.theme['border']});
        }
    `}

    ${media.tablet} {
        padding: 22px;
    }
`
