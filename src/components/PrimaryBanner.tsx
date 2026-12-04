import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import full01 from '../assets/full_01.jpg';
import full02 from '../assets/full_02.jpg';
import full03 from '../assets/full_03.jpg';
import full04 from '../assets/full_04_b.jpg';
import mobile01 from '../assets/mobile_01.jpg';
import mobile02 from '../assets/mobile_02.jpg';
import mobile03 from '../assets/mobile_03.jpg';
import mobile04 from '../assets/mobile_04_b.jpg';

// 1. Banners oficiais (desktop 1920x640 e mobile 600x800)
interface SlideItem {
    id: number;
    desktop: string;
    mobile: string;
    alt: string;
}

const STORE_URL = 'https://www.mercadolivre.com.br/pagina/marketmood?item_id=MLB4128716608&category_id=MLB270875&seller_id=625549907&client=recoview-selleritems&recos_listing=true#origin=upp&component=sellerData&typeSeller=eshop';

const slidesData: SlideItem[] = [
    { id: 1, desktop: full01, mobile: mobile01, alt: 'Bola de Vôlei V Mood 200 Soft Max' },
    { id: 2, desktop: full02, mobile: mobile02, alt: 'Tênis Infantil Kidy Usefull College' },
    { id: 3, desktop: full03, mobile: mobile03, alt: 'Linha de produtos New Balance' },
    { id: 4, desktop: full04, mobile: mobile04, alt: 'Chuteira Futsal Umbro Pro 5 Bump Edição Especial' },
];

const PrimaryBanner: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === slidesData.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <Wrapper>
            <Slides>
            {slidesData.map((slide, index) => (
                <SlidePane
                    key={slide.id}
                    active={index === currentSlide}
                    href={STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-hidden={index !== currentSlide}
                    tabIndex={index === currentSlide ? 0 : -1}
                >
                    <picture>
                        <source media="(max-width: 768px)" srcSet={slide.mobile} />
                        <img
                            src={slide.desktop}
                            alt={slide.alt}
                            className="carousel-image"
                            loading={index === 0 ? 'eager' : 'lazy'}
                        />
                    </picture>
                </SlidePane>
            ))}
            </Slides>

            <Pagination>
                {slidesData.map((_, index) => (
                    <Bullet 
                        key={index} 
                        active={index === currentSlide} 
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Ver banner ${index + 1}`}
                    />
                ))}
            </Pagination>
        </Wrapper>
    );
};

// --- ESTILOS ---

const Wrapper = styled.section`
    width: 100%;
    margin-top: 70px; /* altura da navbar fixa */
    position: relative;
    overflow: hidden;
    background: var(--primary-500);
`;

const Slides = styled.div`
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 640;

    @media (max-width: 768px) {
        aspect-ratio: 600 / 800;
    }
`;

const SlidePane = styled.a<{ active: boolean }>`
    position: absolute;
    inset: 0;
    display: block;
    opacity: ${props => (props.active ? 1 : 0)};
    z-index: ${props => (props.active ? 1 : 0)};
    pointer-events: ${props => (props.active ? 'auto' : 'none')};
    transition: opacity 1.5s ease-in-out;

    picture {
        display: block;
        width: 100%;
        height: 100%;
    }

    .carousel-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
`;

const Pagination = styled.div`
    position: absolute;
    bottom: clamp(10px, 2.5vw, 40px);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 12px;
    z-index: 20;

    /* No celular os banners têm o botão embaixo: bolinhas ficam numa faixa abaixo */
    @media (max-width: 768px) {
        position: static;
        transform: none;
        justify-content: center;
        padding: 14px 0;
    }
`;

const Bullet = styled.button<{ active: boolean }>`
    width: ${props => (props.active ? '35px' : '10px')};
    height: 10px;
    border-radius: 5px;
    border: none;
    background: ${props => (props.active ? 'var(--secondary-500)' : 'rgba(255,255,255,0.5)')};
    cursor: pointer;
    transition: all 0.4s ease;
`;

export default PrimaryBanner;