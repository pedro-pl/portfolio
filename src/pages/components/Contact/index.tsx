import { useEffect, useState } from 'react';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { SectionEyebrow } from '../../../components/SectionHeader';
import { email, links } from '../../../mocks/links';
import { Wrapper } from '../../styles';
import { Container, EmailBox, Lead, Socials, Title } from './styles';

export function Contact() {
    const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

    useEffect(() => {
        if (copyStatus === 'idle') return;

        const timer = setTimeout(() => setCopyStatus('idle'), 2000);

        return () => clearTimeout(timer);
    }, [copyStatus]);

    async function handleCopyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            setCopyStatus('copied');
        } catch {
            setCopyStatus('error');
        }
    }

    return (
        <Container id="contato">
            <Wrapper>
                <SectionEyebrow index="05" label="Contato" />

                <Title>Vamos <em>conversar?</em></Title>

                <Lead>
                    Estou aberto a vagas de front-end e sempre topo trocar uma ideia com outros devs. O jeito mais
                    rápido de falar comigo é por e-mail.
                </Lead>

                <EmailBox>
                    <a href={`mailto:${email}`}><Icon name="mail" /><span>{email}</span></a>

                    <Button as="button" type="button" $small onClick={handleCopyEmail}>
                        <Icon name="copy" />
                        <span aria-live="polite">
                            {{ idle: 'Copiar', copied: 'Copiado!', error: 'Não copiou' }[copyStatus]}
                        </span>
                    </Button>
                </EmailBox>

                <Socials>
                    <Button href={links.linkedin} target="_blank" rel="noreferrer" $variant="outline">
                        <Icon name="linkedin-sm" /> LinkedIn
                    </Button>
                    <Button href={links.github} target="_blank" rel="noreferrer" $variant="outline">
                        <Icon name="github-sm" /> GitHub
                    </Button>
                    <Button href={links.whatsapp} target="_blank" rel="noreferrer" $variant="outline">
                        <Icon name="whatsapp" /> WhatsApp
                    </Button>
                </Socials>
            </Wrapper>
        </Container>
    )
}
