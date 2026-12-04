import styled from 'styled-components';
import { FaPhoneAlt } from 'react-icons/fa';

const SAC = '+55 19 99907-7309';

const Contato = () => {
  return (
    <Section id="contato">
      <h2>Contato</h2>
      <div className="underline"></div>
      <p>Fale com o nosso SAC</p>
      <p className="phone">
        <FaPhoneAlt aria-hidden /> {SAC}
      </p>
    </Section>
  );
};

const Section = styled.section`
  width: 100%;
  padding: 5rem 2rem 6rem;
  background: #fff;
  text-align: center;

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
    margin: 0 auto 1.5rem;
  }

  p {
    color: var(--grey-700);
    font-size: 1.15rem;
    margin-bottom: 1.75rem;
  }

  /* Número em destaque, estático (sem link e sem hover) */
  .phone {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    margin: 0;
    color: var(--primary-500);
    font-size: clamp(1.4rem, 4vw, 1.9rem);
    font-weight: 700;
    letter-spacing: 0.5px;

    svg {
      color: var(--secondary-500);
      font-size: 0.85em;
    }
  }
`;

export default Contato;
