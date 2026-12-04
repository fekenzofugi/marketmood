import React from 'react';
import styled, { keyframes } from 'styled-components';
import joma from '../assets/brands/joma.png';
import newBalance from '../assets/brands/newbalance.svg';
import umbro from '../assets/brands/umbro.svg';
import acp from '../assets/brands/acp.png';
import dass from '../assets/brands/dass.png';
import leonora from '../assets/brands/leonora.png';
import olympikus from '../assets/brands/olympikus.png';
import vulcabras from '../assets/brands/vulcabras.png';

interface Partner {
  name: string;
  logo?: string;
}

// Logos hospedados no próprio site. DAC sem arquivo (o site da marca bloqueia o download):
// aparece em texto até receber o logo oficial.
const partners: Partner[] = [
  { name: 'Joma', logo: joma },
  { name: 'New Balance', logo: newBalance },
  { name: 'Umbro', logo: umbro },
  { name: 'Dac' },
  { name: 'ACP', logo: acp },
  { name: 'Dass', logo: dass },
  { name: 'Leonora', logo: leonora },
  { name: 'Olympikus', logo: olympikus },
  { name: 'Vulcabras', logo: vulcabras },
];

const PartnerTicker: React.FC = () => {
  // Duplicamos apenas o necessário para o loop
  const infinitePartners = [...partners, ...partners, ...partners, ...partners];

  return (
    <Section>
      <header id='marcas parceiras'>
        <h2>Marcas Parceiras</h2>
        <div className="underline"></div>
        <p>
          Trabalhamos com marcas líderes em seus segmentos, oferecendo produtos de qualidade e design superior.
        </p>
      </header>

      <TickerWrapper>
        <TickerTrack>
          {infinitePartners.map((partner, index) => (
            <LogoCard key={index}>
              {partner.logo ? (
                <img src={partner.logo} alt={partner.name} title={partner.name} />
              ) : (
                <span className="wordmark" title={partner.name}>{partner.name.toUpperCase()}</span>
              )}
            </LogoCard>
          ))}
        </TickerTrack>
      </TickerWrapper>
    </Section>
  );
};

// --- ESTILOS ---

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); } /* Ajustado para o loop correto */
`;

const Section = styled.section`
  padding: 8rem 0;
  background: #fff;
  /* Garante que nada saia dos limites da tela nesta seção */
  width: 100%;
  max-width: 100vw; 
  overflow: hidden; 

  header {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 5rem auto;
    padding: 0 2rem;

    h2 {
      font-size: clamp(1.8rem, 5vw, 2.8rem);
      color: var(--primary-500);
      text-transform: uppercase;
      letter-spacing: 3px;
      margin-bottom: 1rem;
      font-weight: 800;
    }

    .underline {
      width: 80px;
      height: 6px;
      background: var(--secondary-500);
      margin: 0 auto 2rem auto;
    }

    p {
      color: var(--grey-700);
      line-height: 1.6;
      font-size: 1.2rem;
      font-weight: 500;
    }
  }
`;

const TickerWrapper = styled.div`
  width: 100%;
  overflow: hidden; /* Segunda camada de segurança contra overflow */
  position: relative;
  
  &::before, &::after {
    content: "";
    position: absolute;
    top: 0;
    width: 15%;
    height: 100%;
    z-index: 2;
    pointer-events: none;
  }
  &::before {
    left: 0;
    background: linear-gradient(to right, white, transparent);
  }
  &::after {
    right: 0;
    background: linear-gradient(to left, white, transparent);
  }
`;

const TickerTrack = styled.div`
  display: flex;
  width: max-content; /* Usa o tamanho real dos itens sem quebrar linha */
  align-items: center;
  animation: ${scroll} 40s linear infinite; /* Aumentei o tempo para ficar mais suave */

  &:hover {
    animation-play-state: paused;
  }
`;

const LogoCard = styled.div`
  width: 280px; 
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;

  img {
    width: 160px;
    height: 80px;
    object-fit: contain;
    filter: grayscale(100%) brightness(0.6); 
    opacity: 0.8;
    transition: all 0.4s ease-in-out;

    &:hover {
      filter: grayscale(0%) brightness(1);
      opacity: 1;
      transform: scale(1.1);
    }
  }

  .wordmark {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: 2px;
    color: #4b5563;
    opacity: 0.8;
  }
`;

export default PartnerTicker;