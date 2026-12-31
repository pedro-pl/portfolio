import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Arrow, Container, Dot, Dots, Slide, Track, Viewport } from './styles';

export interface CarouselImage {
    src: string;
    alt: string;
}

interface CarouselProps {
    label: string;
    images: CarouselImage[];
    initialIndex?: number;
    fullscreen?: boolean;
    onImageClick?: (index: number) => void;
}

export function Carousel({ label, images, initialIndex = 0, fullscreen = false, onImageClick }: CarouselProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const settleTimer = useRef<number>(undefined);
    const [current, setCurrent] = useState(initialIndex);
    const hasControls = images.length > 1;

    function goTo(index: number) {
        const track = trackRef.current;
        if (!track) return;

        const target = (index + images.length) % images.length;
        setCurrent(target);
        track.scrollTo({ left: target * track.clientWidth });
    }

    // Só lê a posição quando o scroll para: assim o swipe atualiza os pontos
    // e cliques seguidos nas setas não se perdem no meio da animação.
    function handleScroll() {
        window.clearTimeout(settleTimer.current);
        settleTimer.current = window.setTimeout(() => {
            const track = trackRef.current;
            if (!track || !track.clientWidth) return;

            setCurrent(Math.round(track.scrollLeft / track.clientWidth));
        }, 150);
    }

    // Espera o próximo quadro: dentro do modal, a largura só existe depois que ele abre.
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const track = trackRef.current;
            track?.scrollTo({ left: initialIndex * track.clientWidth, behavior: 'instant' });
        });

        return () => cancelAnimationFrame(frame);
    }, [initialIndex]);

    useEffect(() => {
        if (!fullscreen || !hasControls) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

            event.preventDefault();
            goTo(current + (event.key === 'ArrowRight' ? 1 : -1));
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    });

    return (
        <Container
            role="group"
            aria-roledescription={hasControls ? 'carrossel' : undefined}
            aria-label={label}
            $fullscreen={fullscreen}
        >
            {hasControls && (
                <Dots>
                    {images.map(({ src, alt }, index) => (
                        <Dot
                            key={src}
                            type="button"
                            aria-label={`Ver imagem ${index + 1} de ${images.length}: ${alt}`}
                            aria-current={index === current}
                            onClick={() => goTo(index)}
                        />
                    ))}
                </Dots>
            )}

            <Viewport>
                <Track ref={trackRef} onScroll={handleScroll}>
                    {images.map(({ src, alt }, index) => (
                        onImageClick ? (
                            <Slide
                                key={src}
                                as="button"
                                type="button"
                                tabIndex={index === current ? 0 : -1}
                                aria-label={`Ampliar imagem: ${alt}`}
                                onClick={() => onImageClick(index)}
                            >
                                <img src={src} alt="" loading="lazy" />
                            </Slide>
                        ) : (
                            <Slide key={src}>
                                <img src={src} alt={alt} />
                            </Slide>
                        )
                    ))}
                </Track>

                {hasControls && (
                    <>
                        <Arrow type="button" $side="left" aria-label="Imagem anterior" onClick={() => goTo(current - 1)}>
                            <Icon name="arrow-right" />
                        </Arrow>
                        <Arrow type="button" $side="right" aria-label="Próxima imagem" onClick={() => goTo(current + 1)}>
                            <Icon name="arrow-right" />
                        </Arrow>
                    </>
                )}
            </Viewport>
        </Container>
    )
}
