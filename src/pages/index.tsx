import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';
import { Contact } from './components/Contact';

export function Home() {
    return (
        <div id="inicio">
            <Header />

            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Stack />
                <Contact />
            </main>

            <Footer />
        </div>
    )
}
