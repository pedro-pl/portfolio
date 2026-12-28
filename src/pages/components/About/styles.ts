import styled from 'styled-components';
import { fonts, media } from '../../../styles/media';

export const Content = styled.div`
    display: grid;
    grid-template-columns: 3fr 2fr;
    align-items: start;
    gap: clamp(40px, 7vw, 89.6px);

    ${media.tablet} {
        grid-template-columns: 1fr;
        gap: 40px;
    }
`

export const Text = styled.div`
    display: grid;
    gap: 20px;
    color: ${props => props.theme['text-muted']};
    font-size: 17.92px;
    line-height: 1.75;

    strong {
        color: ${props => props.theme['text']};
        font-weight: 500;
    }

    ${media.tablet} {
        font-size: 16.8px;
    }
`

export const Facts = styled.dl`
    border-top: 1px solid ${props => props.theme['border']};

    > div {
        padding: 18px 0;
        border-bottom: 1px solid ${props => props.theme['border']};
    }

    dt {
        margin-bottom: 4px;
        color: ${props => props.theme['text-subtle']};
        font-family: ${fonts.mono};
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    dd {
        font-weight: 500;
    }

    span {
        color: ${props => props.theme['text-subtle']};
    }
`
