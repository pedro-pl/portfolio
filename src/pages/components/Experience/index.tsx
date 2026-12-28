import { SectionHeader } from '../../../components/SectionHeader';
import { Badge, TagList } from '../../../components/Tag';
import { experiences } from '../../../mocks/experiences';
import { formatDuration, formatYearMonth } from '../../../utils/date';
import { Section, Wrapper } from '../../styles';
import { Activities, Company, Item, List, Period, Role } from './styles';

export function Experience() {
    return (
        <Section id="experiencia">
            <Wrapper>
                <SectionHeader index="02" label="Experiência" title="Onde já" accent="trabalhei" />

                <List>
                    {experiences.map(({ id, role, company, start, end, activities, skills }) => (
                        <Item key={id}>
                            <Period>
                                <span>{formatYearMonth(start)} — {end ? formatYearMonth(end) : 'atual'}</span>
                                <small>{formatDuration(start, end)}</small>
                            </Period>

                            <div>
                                <Role>
                                    <h3>{role}</h3>
                                    {!end && <Badge $tone="success">Atual</Badge>}
                                </Role>
                                <Company>{company}</Company>

                                <Activities>
                                    {activities.map(activity => <li key={activity}>{activity}</li>)}
                                </Activities>

                                <TagList items={skills} />
                            </div>
                        </Item>
                    ))}
                </List>
            </Wrapper>
        </Section>
    )
}
