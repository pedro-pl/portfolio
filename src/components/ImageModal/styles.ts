import styled from 'styled-components';

export const Dialog = styled.dialog`
    width: 100%;
    max-width: none;
    height: 100dvh;
    max-height: none;
    border: 0;
    background: ${props => props.theme['background']};
    color: ${props => props.theme['text']};
`

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    height: 100%;
`

export const TopBar = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 12px 20px;

    strong {
        font-weight: 600;
        letter-spacing: -0.01em;
    }
`
