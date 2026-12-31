import { useEffect, useRef, type MouseEvent } from 'react';
import { IconButton } from '../Button';
import { Carousel, type CarouselImage } from '../Carousel';
import { Icon } from '../Icon';
import { Content, Dialog, TopBar } from './styles';

interface ImageModalProps {
    title: string;
    images: CarouselImage[];
    initialIndex: number;
    onClose: () => void;
}

export function ImageModal({ title, images, initialIndex, onClose }: ImageModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
    }, []);

    // Fecha pelo <dialog>, que devolve o foco para a imagem clicada no card.
    function close() {
        dialogRef.current?.close();
    }

    function handleClick(event: MouseEvent) {
        if (!(event.target as Element).closest('img, button')) close();
    }

    return (
        <Dialog ref={dialogRef} aria-label={`Imagens do projeto ${title}`} onClose={onClose} onClick={handleClick}>
            <Content>
                <TopBar>
                    <strong>{title}</strong>
                    <IconButton as="button" type="button" $size={40} onClick={close} aria-label="Fechar">
                        <Icon name="close" />
                    </IconButton>
                </TopBar>

                <Carousel label={`Telas do projeto ${title}`} images={images} initialIndex={initialIndex} fullscreen />
            </Content>
        </Dialog>
    )
}
