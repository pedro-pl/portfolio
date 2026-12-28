import styled from 'styled-components';
import { fonts, media } from '../../../styles/media';

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;

    ${media.tablet} {
        grid-template-columns: minmax(0, 1fr);
    }
`

export const Card = styled.article`
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid ${props => props.theme['border']};
    border-radius: 20px;
    background: ${props => props.theme['surface']};
    transition: border-color 0.2s;

    &:hover {
        border-color: ${props => props.theme['border-strong']};
    }
`

export const Visual = styled.div`
    display: flex;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    padding: 32px 32px 0;
    border-bottom: 1px solid ${props => props.theme['border']};
    background: ${props => props.theme['surface-alt']};

    ${media.tablet} {
        padding: 20px 20px 0;
    }
`

export const Window = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid ${props => props.theme['border-strong']};
    border-bottom: 0;
    border-radius: 10px 10px 0 0;
    background: ${props => props.theme['surface']};
    box-shadow: ${props => props.theme['window-shadow']};

    img {
        display: block;
        flex: 1;
        width: 100%;
        min-height: 0;
        object-fit: cover;
        object-position: top;
    }
`

export const WindowBar = styled.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 5px;
    height: 24px;
    padding: 0 10px;
    border-bottom: 1px solid ${props => props.theme['border']};

    i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: ${props => props.theme['border-strong']};
    }
`

export const Body = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 28px;

    > p {
        margin: 10px 0 16px;
        color: ${props => props.theme['text-muted']};
        font-size: 15px;
    }

    ${media.tablet} {
        padding: 20px;
    }
`

export const Heading = styled.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px 12px;

    h3 {
        font-size: 20px;
        font-weight: 600;
        line-height: 1.6;
        letter-spacing: -0.02em;
    }

    > span {
        color: ${props => props.theme['text-subtle']};
        font-family: ${fonts.mono};
        font-size: 12px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
    }
`

export const Links = styled.div`
    display: flex;
    gap: 20px;
    margin-top: auto;
    padding-top: 22px;
`

export const Soon = styled.span`
    margin-top: auto;
    padding-top: 22px;
    color: ${props => props.theme['text-subtle']};
    font-family: ${fonts.mono};
    font-size: 12.5px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`
