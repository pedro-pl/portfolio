import { SectionHeader } from '../../../components/SectionHeader';
import { stack } from '../../../mocks/stack';
import { Section, Wrapper } from '../../styles';
import { Card, Grid } from './styles';

export function Stack() {
    return (
        <Section id="stack">
            <Wrapper>
                <SectionHeader index="04" label="Stack" title="Ferramentas do" accent="dia a dia" />

                <Grid>
                    {stack.map(({ id, title, description, skills, highlight }) => (
                        <Card key={id} $highlight={highlight}>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <ul>
                                {skills.map(skill => <li key={skill}>{skill}</li>)}
                            </ul>
                        </Card>
                    ))}
                </Grid>
            </Wrapper>
        </Section>
    )
}
