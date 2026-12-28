import styled from 'styled-components';
import { media } from '../styles/media';

export const Section = styled.section`
    padding: 64px 0;
    border-top: 1px solid ${props => props.theme['border']};

    ${media.tablet} {
        padding: 40px 0;
    }
`

export const Wrapper = styled.div`
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 40px;

    ${media.tablet} {
        padding: 0 20px;
    }
`
