import styled from 'styled-components';
import { fonts, media } from '../../../styles/media';
import { Section } from '../../styles';

export const Container = styled(Section)`
    padding-top: calc(clamp(72px, 11vw, 128px) + 4px);
    padding-bottom: clamp(88px, 13.2vw, 153.6px);
`

export const Title = styled.h2`
    margin-top: 22px;
    font-size: clamp(48px, 10vw, 104px);
    font-weight: 600;
    line-height: 0.95;
    letter-spacing: -0.05em;

    em {
        color: ${props => props.theme['accent']};
        font-family: ${fonts.serif};
        font-size: 1.05em;
        font-weight: 400;
        letter-spacing: -0.01em;
    }
`

export const Lead = styled.p`
    max-width: 634px;
    margin-top: 24px;
    color: ${props => props.theme['text-muted']};
    font-size: 18.4px;

    ${media.tablet} {
        font-size: 16.8px;
    }
`

export const EmailBox = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    max-width: 560px;
    margin-top: 40px;
    padding: 8px 8px 8px 22px;
    border: 1px solid ${props => props.theme['border-strong']};
    border-radius: 999px;
    background: ${props => props.theme['surface']};

    > a {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        font-size: 19.2px;
        font-weight: 500;

        > span:first-child {
            color: ${props => props.theme['text-subtle']};
        }

        > span:last-child {
            overflow: hidden;
            text-overflow: ellipsis;
        }
    }

    ${media.phone} {
        flex-direction: column;
        align-items: stretch;
        padding: 18px;
        border-radius: 20px;

        > a {
            font-size: 16px;
        }
    }
`

export const Socials = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 16px;

    ${media.phone} {
        > a {
            flex-grow: 1;
        }
    }
`
