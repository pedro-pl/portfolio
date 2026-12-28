import styled, { css } from 'styled-components';

interface ButtonProps {
    $variant?: 'primary' | 'outline';
    $small?: boolean;
}

export const Button = styled.a<ButtonProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: ${props => props.$small ? 38 : 46}px;
    padding: 0 ${props => props.$small ? 16 : 20}px;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: ${props => props.$small ? 14 : 15}px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color 0.2s, border-color 0.2s, opacity 0.2s;

    ${props => props.$variant === 'outline' ? css`
        border-color: ${props.theme['border-strong']};
        color: ${props.theme['text']};

        &:hover {
            border-color: ${props.theme['text-subtle']};
            background: ${props.theme['surface']};
        }
    ` : css`
        background: ${props.theme['text']};
        color: ${props.theme['background']};

        &:hover {
            opacity: 0.88;
        }
    `}
`

export const IconButton = styled.a<{ $size?: number }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: ${props => props.$size ?? 46}px;
    height: ${props => props.$size ?? 46}px;
    border: 1px solid ${props => props.theme['border']};
    border-radius: 999px;
    background: transparent;
    color: ${props => props.theme['text']};
    transition: background-color 0.2s, border-color 0.2s;

    &:hover {
        border-color: ${props => props.theme['border-strong']};
        background: ${props => props.theme['surface']};
    }
`

export const TextLink = styled.a<{ $muted?: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.6;
    white-space: nowrap;
    color: ${props => props.theme[props.$muted ? 'text-muted' : 'text']};
    transition: color 0.2s;

    &:hover {
        color: ${props => props.theme['accent']};
    }
`
