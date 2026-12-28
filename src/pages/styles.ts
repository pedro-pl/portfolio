import styled from 'styled-components';
import { media } from '../styles/media';

export const Section = styled.section`
    padding: clamp(72px, 11vw, 128px) 0;
    border-top: 1px solid ${props => props.theme['border']};
`

export const Wrapper = styled.div`
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 40px;

    ${media.tablet} {
        padding: 0 20px;
    }
`
