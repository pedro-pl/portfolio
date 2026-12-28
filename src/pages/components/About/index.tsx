import { SectionHeader } from '../../../components/SectionHeader';
import { Section, Wrapper } from '../../styles';
import { Content, Facts, Text } from './styles';

export function About() {
    return (
        <Section id="sobre">
            <Wrapper>
                <SectionHeader index="01" label="Sobre" title="Um pouco" accent="sobre mim" />

                <Content>
                    <Text>
                        <p>
                            Sou formado em Análise e Desenvolvimento de Sistemas pela <strong>SPTech</strong>. Comecei
                            minha carreira como estagiário na <strong>Accenture</strong> em 2022 e hoje trabalho
                            na <strong>TGID</strong>, onde desenvolvo e mantenho aplicações web em React e TypeScript.
                        </p>
                        <p>
                            O que eu mais gosto no front-end é pegar um protótipo e transformar em uma interface que
                            funciona bem de verdade: responsiva, consistente e com um código que o próximo dev consegue
                            entender sem precisar de mim do lado.
                        </p>
                        <p>
                            No dia a dia, trabalho perto do time de back-end na integração de APIs, o que me ajuda a
                            antecipar problemas e entregar telas que funcionam bem com dados reais.
                        </p>
                    </Text>

                    <Facts>
                        <div>
                            <dt>Atualmente</dt>
                            <dd>Desenvolvedor Front-end na TGID</dd>
                        </div>
                        <div>
                            <dt>Buscando</dt>
                            <dd>Vagas de front-end pleno</dd>
                        </div>
                        <div>
                            <dt>Formação</dt>
                            <dd>ADS · SPTech <span>(2022–2023)</span></dd>
                        </div>
                        <div>
                            <dt>Localização</dt>
                            <dd>Embu das Artes, SP</dd>
                        </div>
                    </Facts>
                </Content>
            </Wrapper>
        </Section>
    )
}
