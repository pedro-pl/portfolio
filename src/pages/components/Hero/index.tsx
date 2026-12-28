import { Button, IconButton } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { links } from '../../../mocks/links';
import { Wrapper } from '../../styles';
import { Actions, Avatar, Container, Divider, Lead, Profile, Status, Title } from './styles';
import cv from '../../../assets/Curriculo_Pedro_Lucas.pdf';

export function Hero() {
    return (
        <Container>
            <Wrapper>
                <Profile>
                    <Avatar aria-hidden="true">PL</Avatar>

                    <div>
                        <strong>Pedro Lucas</strong>
                        <p>Desenvolvedor Front-end</p>
                    </div>

                    <Status>Aberto a novas oportunidades</Status>
                </Profile>

                <Title>Crio interfaces <em>claras</em> e código fácil de manter.</Title>

                <Lead>
                    Sou desenvolvedor front-end com foco em <strong>React</strong> e <strong>TypeScript</strong>.
                    Transformo protótipos em produtos reais, com atenção a performance, responsividade e
                    consistência visual.
                </Lead>

                <Actions>
                    <Button href="#projetos">Ver projetos <Icon name="arrow-right" /></Button>
                    <Button href={cv} download $variant="outline">Baixar CV <Icon name="download" /></Button>

                    <Divider />

                    <IconButton href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                        <Icon name="github" />
                    </IconButton>
                    <IconButton href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                        <Icon name="linkedin" />
                    </IconButton>
                </Actions>
            </Wrapper>
        </Container>
    )
}
