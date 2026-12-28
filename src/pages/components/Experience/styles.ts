import styled from 'styled-components';
import { fonts, media } from '../../../styles/media';

export const List = styled.ol`
    border-top: 1px solid ${props => props.theme['border']};
`

export const Item = styled.li`
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 32px;
    padding: 40px 0;
    border-bottom: 1px solid ${props => props.theme['border']};

    ${media.tablet} {
        grid-template-columns: 1fr;
        gap: 12px;
        padding: 28px 0;
    }

    &:last-child {
        padding-bottom: 0;
        border-bottom: 0;
    }
`

export const Period = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: 4px;
    color: ${props => props.theme['text-muted']};
    font-family: ${fonts.mono};
    font-size: 13px;
    line-height: 1.6;

    span {
        letter-spacing: 0.04em;
        text-transform: uppercase;
    }

    small {
        color: ${props => props.theme['text-subtle']};
        font-size: inherit;
    }

    ${media.tablet} {
        flex-flow: row wrap;
        gap: 0 12px;
    }
`

export const Role = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 12px;

    h3 {
        font-size: 22px;
        font-weight: 600;
        line-height: 1.3;
        letter-spacing: -0.02em;
    }

    ${media.tablet} {
        h3 {
            font-size: 18.4px;
        }
    }
`

export const Company = styled.p`
    margin-top: 2px;
    color: ${props => props.theme['accent']};
    font-weight: 500;
`

export const Activities = styled.ul`
    display: grid;
    gap: 10px;
    max-width: 722px;
    margin: 18px 0 20px;
    color: ${props => props.theme['text-muted']};

    li {
        position: relative;
        padding-left: 22px;

        &::before {
            content: '';
            position: absolute;
            top: 0.8em;
            left: 2px;
            width: 10px;
            height: 1px;
            background: ${props => props.theme['text-subtle']};
        }
    }
`
