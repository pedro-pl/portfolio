import { ReactNode } from 'react';
import { Accent, Container, Eyebrow, Title } from './styles';

interface EyebrowProps {
    index: string;
    label: string;
}

interface SectionHeaderProps extends EyebrowProps {
    title: string;
    accent: string;
    action?: ReactNode;
}

export function SectionEyebrow({ index, label }: EyebrowProps) {
    return <Eyebrow><span>{index}</span>{label}</Eyebrow>
}

export function SectionHeader({ index, label, title, accent, action }: SectionHeaderProps) {
    return (
        <Container>
            <div>
                <SectionEyebrow index={index} label={label} />
                <Title>{title} <Accent>{accent}</Accent></Title>
            </div>

            {action}
        </Container>
    )
}
