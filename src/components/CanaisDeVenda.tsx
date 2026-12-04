import React from 'react';
import styled from 'styled-components';
import mercadoLivreLogo from '../assets/mercado_livre.jpg';
import { FaArrowRight, FaTiktok } from "react-icons/fa";

interface Canal {
  name: string;
  logo: React.ReactNode;
  description: string;
  url?: string; // sem url, a faixa aparece sem o link "Visitar"
}

const canais: Canal[] = [
  {
    name: 'Mercado Livre',
    logo: <img src={mercadoLivreLogo} alt="" />,
    description: 'Nossa loja oficial no principal marketplace da América Latina.',
    url: 'https://www.mercadolivre.com.br/pagina/marketmood?item_id=MLB4128716608&category_id=MLB270875&seller_id=625549907&client=recoview-selleritems&recos_listing=true#origin=upp&component=sellerData&typeSeller=eshop',
  },
  {
    name: 'TikTok Shop',
    logo: <span className="icon-logo"><FaTiktok aria-hidden /></span>,
    description: 'Também estamos no TikTok Shop.',
    url: undefined, // TODO: link da loja no TikTok Shop
  },
];

const CanaisDeVenda: React.FC = () => {
  return (
    <Section>
      <header id='canais de venda'>
        <h5>Canais de Venda</h5>
        <h2>Onde Estamos</h2>
        <div className="title-underline"></div>
        <p>
          Além de nossa loja própria, estamos presentes nos maiores marketplaces do país.
        </p>
      </header>

      <List>
        {canais.map((canal) => (
          <Channel key={canal.name}>
            {canal.logo}
            <div className="info">
              <h4>{canal.name}</h4>
              <p>{canal.description}</p>
            </div>
            {canal.url && (
              <a href={canal.url} target="_blank" rel="noopener noreferrer">
                Visitar Loja Oficial <FaArrowRight aria-hidden />
              </a>
            )}
          </Channel>
        ))}
      </List>
    </Section>
  );
};

// --- ESTILOS ---

const Section = styled.section`
  padding: 5rem 2rem;
  background: var(--background-secondary-color);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  header {
    text-align: center;
    max-width: 800px;
    margin-bottom: 2.5rem;

    h5 {
      color: var(--grey-500);
      font-weight: 700;
      letter-spacing: 2px;
      margin-bottom: 0.5rem;
    }

    h2 {
      font-size: clamp(1.8rem, 5vw, 2.8rem);
      color: var(--primary-500);
      text-transform: uppercase;
      letter-spacing: 3px;
      margin-bottom: 1rem;
      font-weight: 800;
    }

    .title-underline {
      width: 80px;
      height: 6px;
      background: var(--secondary-500);
      margin: 0 auto 1.5rem auto;
    }

    p {
      color: var(--grey-600);
      line-height: 1.6;
      font-size: 1.1rem;
      font-weight: 500;
    }
  }

  @media (max-width: 600px) {
    padding: 4rem 1.25rem;
  }
`;

const List = styled.div`
  width: 100%;
  max-width: 640px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Channel = styled.div`
  width: 100%;
  max-width: 640px;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1rem 1.5rem 1rem 1rem;
  border: 1px solid var(--grey-200);
  border-radius: 12px;
  background: #fff;

  img,
  .icon-logo {
    width: 64px;
    height: 64px;
    border-radius: 10px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .icon-logo {
    display: grid;
    place-items: center;
    background: #000;
    color: #fff;
    font-size: 1.9rem;
  }

  .info {
    flex: 1;

    h4 {
      font-size: 1.1rem;
      color: var(--primary-500);
      text-transform: none;
      margin-bottom: 0.2rem;
    }

    p {
      margin: 0;
      font-size: 0.95rem;
      color: var(--grey-600);
      line-height: 1.5;
    }
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    flex-shrink: 0;
    color: var(--secondary-700);
    font-weight: 700;
    font-size: 0.95rem;

    svg {
      transition: transform 0.3s ease;
    }

    &:hover svg {
      transform: translateX(4px);
    }
  }

  @media (max-width: 600px) {
    flex-wrap: wrap;

    .info {
      flex: 1 1 calc(100% - 64px - 1.25rem);
    }

    a {
      width: 100%;
      justify-content: center;
      padding-top: 0.75rem;
      border-top: 1px solid var(--grey-200);
    }
  }
`;

export default CanaisDeVenda;
