import styled from 'styled-components';
import logo from '../assets/logo.png';

const About = () => {
    return (
        <Wrapper id="sobre nós">
            <div className="content">
                <img className="logo" src={logo} alt="MarketMood" />

                <div className="text">
                    <h2>Conheça a MarketMood</h2>
                    <div className="underline"></div>
                    <p>
                        A <strong>MarketMood</strong> é uma distribuidora com uma ampla variedade de produtos,
                        conectando grandes marcas ao consumidor final com eficiência e agilidade pelo Mercado Livre.
                    </p>
                    <p>
                        Somos parceiros oficiais de marcas líderes como <strong>Dac, ACP, Grupo Dass (New Balance, Fila, Umbro) e Grupo Vulcabras</strong>.
                        Nosso catálogo abrange desde <strong>artigos esportivos</strong> até <strong>materiais escolares e de escritório</strong>,
                        com a garantia de procedência das maiores fabricantes do mercado.
                    </p>
                </div>
            </div>
        </Wrapper>
    );
};

const Wrapper = styled.section`
    width: 100%;
    padding: 6rem 2rem;
    background: var(--background-secondary-color);

    .content {
        max-width: 1000px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 4rem;
        align-items: center;
    }

    .logo {
        width: 100%;
        height: auto;
    }

    h2 {
        font-size: clamp(1.8rem, 5vw, 2.6rem);
        color: var(--primary-500);
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 1rem;
    }

    .underline {
        width: 80px;
        height: 6px;
        background: var(--secondary-500);
        margin-bottom: 2rem;
    }

    p {
        font-size: 1.1rem;
        color: var(--grey-700);
        line-height: 1.7;
        margin-bottom: 1.25rem;
    }

    @media (max-width: 860px) {
        padding: 4rem 1.25rem;

        .content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            text-align: center;
        }

        .logo {
            max-width: 200px;
            margin: 0 auto;
        }

        .underline {
            margin: 0 auto 1.5rem;
        }
    }
`;

export default About;
