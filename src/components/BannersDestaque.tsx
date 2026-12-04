import React from 'react';
import styled from 'styled-components';
import meio01 from '../assets/meio_01.png';
import meio02 from '../assets/meio_02.png';
import meio03 from '../assets/meio_03.png';
import meio01Mobile from '../assets/meio_01_b.png';
import meio02Mobile from '../assets/meio_02_b.png';
import meio03Mobile from '../assets/meio_03_b.png';

// Banners oficiais de meio de página (desktop 1500x375 e mobile 600x340)
const STORE_URL = 'https://www.mercadolivre.com.br/pagina/marketmood?item_id=MLB4128716608&category_id=MLB270875&seller_id=625549907&client=recoview-selleritems&recos_listing=true#origin=upp&component=sellerData&typeSeller=eshop';

const banners = [
  { id: 1, desktop: meio01, mobile: meio01Mobile, alt: 'Linha de produtos Olympikus' },
  { id: 2, desktop: meio02, mobile: meio02Mobile, alt: 'Linha completa de Material Escolar' },
  { id: 3, desktop: meio03, mobile: meio03Mobile, alt: 'Conheça nossa linha de Vinhos e Espumantes' },
];

const BannersDestaque: React.FC = () => {
  return (
    <Section>
      <header id='destaques'>
        <h2>Nossas Linhas</h2>
        <div className="underline"></div>
      </header>

      <List>
        {banners.map((banner) => (
          <BannerLink key={banner.id} href={STORE_URL} target="_blank" rel="noopener noreferrer">
            <picture>
              <source media="(max-width: 768px)" srcSet={banner.mobile} />
              <img src={banner.desktop} alt={banner.alt} loading="lazy" />
            </picture>
          </BannerLink>
        ))}
      </List>
    </Section>
  );
};

// --- ESTILOS ---

const Section = styled.section`
  padding: 6rem 2rem;
  background: var(--grey-50);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  header {
    text-align: center;
    max-width: 800px;
    margin-bottom: 4rem;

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
      margin: 0 auto;
    }
  }

  @media (max-width: 600px) {
    padding: 4rem 1rem;
  }
`;

const List = styled.div`
  width: 100%;
  max-width: var(--max-width);
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (max-width: 768px) {
    max-width: 600px;
    gap: 1.25rem;
  }
`;

const BannerLink = styled.a`
  display: block;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-3);
  transition: var(--transition);

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-4);
  }
`;

export default BannersDestaque;
