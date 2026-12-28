import styled from 'styled-components';
import { media } from '../../styles/media';

export const Container = styled.footer`
    border-top: 1px solid ${props => props.theme['border']};
`

export const Content = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    max-width: 1120px;
    margin: 0 auto;
    padding: 28px 40px;

    p {
        color: ${props => props.theme['text-subtle']};
        font-size: 14px;
    }

    ${media.tablet} {
        padding: 28px 20px;
    }
`
