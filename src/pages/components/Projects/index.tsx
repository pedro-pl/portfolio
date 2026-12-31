import { useState } from 'react';
import { TextLink } from '../../../components/Button';
import { Carousel, type CarouselImage } from '../../../components/Carousel';
import { Icon } from '../../../components/Icon';
import { ImageModal } from '../../../components/ImageModal';
import { SectionHeader } from '../../../components/SectionHeader';
import { TagList } from '../../../components/Tag';
import { links } from '../../../mocks/links';
import { projects } from '../../../mocks/projects';
import { Section, Wrapper } from '../../styles';
import { Body, Card, Grid, Heading, Links, Soon, Visual, Window, WindowBar } from './styles';

interface OpenImage {
    title: string;
    images: CarouselImage[];
    initialIndex: number;
}

export function Projects() {
    const [openImage, setOpenImage] = useState<OpenImage | null>(null);

    return (
        <Section id="projetos">
            <Wrapper>
                <SectionHeader
                    index="03"
                    label="Projetos"
                    title="Alguns"
                    accent="projetos"
                    action={
                        <TextLink href={links.github} target="_blank" rel="noreferrer">
                            Ver tudo no GitHub <Icon name="arrow-up-right" />
                        </TextLink>
                    }
                />

                <Grid>
                    {projects.map(({ id, name, origin, description, skills, images, linkGit, linkWeb }) => (
                        <Card key={id}>
                            <Visual>
                                <Window>
                                    <WindowBar aria-hidden="true"><i /><i /><i /></WindowBar>
                                    <Carousel
                                        label={`Telas do projeto ${name}`}
                                        images={images}
                                        onImageClick={(index) => setOpenImage({ title: name, images, initialIndex: index })}
                                    />
                                </Window>
                            </Visual>

                            <Body>
                                <Heading>
                                    <h3>{name}</h3>
                                    <span>{origin}</span>
                                </Heading>
                                <p>{description}</p>
                                <TagList items={skills} />
                                {linkWeb || linkGit ? (
                                    <Links>
                                        {linkWeb && (
                                            <TextLink href={linkWeb} target="_blank" rel="noreferrer" aria-label={`Ver ${name} online`}>
                                                Ver online <Icon name="arrow-up-right" />
                                            </TextLink>
                                        )}
                                        {linkGit && (
                                            <TextLink href={linkGit} target="_blank" rel="noreferrer" $muted aria-label={`Ver código de ${name}`}>
                                                Ver código <Icon name="arrow-up-right" />
                                            </TextLink>
                                        )}
                                    </Links>
                                ) : (
                                    <Soon>Em breve</Soon>
                                )}
                            </Body>
                        </Card>
                    ))}
                </Grid>
            </Wrapper>

            {openImage && (
                <ImageModal {...openImage} onClose={() => setOpenImage(null)} />
            )}
        </Section>
    )
}
