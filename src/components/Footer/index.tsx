import { TextLink } from '../Button';
import { Icon } from '../Icon';
import { Container, Content } from './styles';

export function Footer() {
    return (
        <Container>
            <Content>
                <p>© {new Date().getFullYear()} Pedro Lucas. Feito com React, TypeScript e Styled Components.</p>

                <TextLink href="#inicio" $muted>
                    Voltar ao topo <Icon name="arrow-up" />
                </TextLink>
            </Content>
        </Container>
    )
}
