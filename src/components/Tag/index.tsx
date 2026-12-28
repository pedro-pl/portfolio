import styled from 'styled-components';
import { fonts } from '../../styles/media';

export const Badge = styled.span<{ $tone: 'success' | 'accent' }>`
    padding: 3px 10px;
    border-radius: 999px;
    background: ${props => props.theme[props.$tone === 'success' ? 'success-soft' : 'accent-soft']};
    color: ${props => props.theme[props.$tone]};
    font-family: ${fonts.mono};
    font-size: 11.5px;
    line-height: 1.6;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`

const List = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    li {
        padding: 4px 10px;
        border: 1px solid ${props => props.theme['border']};
        border-radius: 999px;
        background: ${props => props.theme['surface-alt']};
        color: ${props => props.theme['text-muted']};
        font-family: ${fonts.mono};
        font-size: 12px;
        line-height: 1.6;
        white-space: nowrap;
    }
`

interface TagListProps {
    items: string[];
    className?: string;
}

export function TagList({ items, className }: TagListProps) {
    return (
        <List className={className} aria-label="Tecnologias">
            {items.map(item => <li key={item}>{item}</li>)}
        </List>
    )
}
