import { useEffect } from "react"
import styled from "styled-components"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

// Atualize esta data sempre que o texto mudar.
const ULTIMA_ATUALIZACAO = "4 de dezembro de 2026"
const SAC = "+55 11 97643-7050"
const CNPJ = "38.037.290/0001-10"

const PoliticaPrivacidade = () => {
  useEffect(() => {
    document.title = "Política de Privacidade | Market Mood"
  }, [])

  return (
    <Wrapper>
      <Navbar />
      <Content>
        <header>
          <h1>Política de Privacidade</h1>
          <div className="underline"></div>
          <p className="updated">Última atualização: {ULTIMA_ATUALIZACAO}</p>
        </header>

        <section>
          <h2>1. Quem somos</h2>
          <p>
            Este site (marketmood.com.br) é mantido pela <strong>MarketMood</strong>, inscrita no
            CNPJ <strong>{CNPJ}</strong>, que é a controladora dos dados pessoais tratados nele,
            nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018, "LGPD").
          </p>
          <p>
            Esta política vale apenas para este site institucional. As compras dos nossos produtos
            acontecem no Mercado Livre e seguem a política de privacidade do Mercado Livre.
          </p>
        </section>

        <section>
          <h2>2. Quais dados tratamos</h2>
          <p>
            Este site <strong>não possui formulários</strong>, <strong>não usa cookies</strong> e
            <strong> não usa ferramentas de análise ou de publicidade</strong>. Não pedimos seu nome,
            e-mail, telefone ou qualquer outro cadastro.
          </p>
          <p>
            Como em qualquer site, ao acessar uma página o seu navegador se comunica com o servidor
            de hospedagem, que registra automaticamente dados técnicos de acesso, como o
            <strong> endereço IP</strong>, a data e a hora do acesso e o tipo de navegador.
          </p>
        </section>

        <section>
          <h2>3. Para que usamos esses dados</h2>
          <p>
            Os dados técnicos de acesso são usados apenas para entregar as páginas do site e para
            garantir a segurança do serviço, por exemplo para prevenir ataques e abusos. A base legal
            é o legítimo interesse (art. 7º, IX, da LGPD). Não usamos esses dados para criar perfis
            nem para enviar publicidade.
          </p>
        </section>

        <section>
          <h2>4. Com quem compartilhamos</h2>
          <p>
            O site é hospedado no <strong>GitHub Pages</strong> (GitHub, Inc.), cujos servidores
            podem estar fora do Brasil. É o GitHub que registra e guarda os dados técnicos de acesso
            descritos acima, pelo prazo e nas condições da sua própria declaração de privacidade.
            Essa transferência internacional é necessária para que o site funcione (art. 33 da LGPD).
          </p>
          <p>
            Não vendemos nem compartilhamos dados pessoais com outras empresas, exceto quando exigido
            por lei ou por ordem de autoridade competente.
          </p>
        </section>

        <section>
          <h2>5. Links para outros sites</h2>
          <p>
            O site tem links para o Mercado Livre e o Instagram. Ao clicar neles você sai deste site,
            e o tratamento dos seus dados passa a seguir as políticas de privacidade dessas
            plataformas.
          </p>
        </section>

        <section>
          <h2>6. Seus direitos</h2>
          <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
          <ul>
            <li>confirmação de que tratamos dados seus e acesso a eles;</li>
            <li>correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
            <li>portabilidade dos dados;</li>
            <li>informação sobre com quem compartilhamos seus dados;</li>
            <li>oposição a um tratamento que considere irregular.</li>
          </ul>
          <p>
            Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).
          </p>
        </section>

        <section>
          <h2>7. Como falar com a gente</h2>
          <p>
            Para dúvidas sobre esta política ou para exercer seus direitos, fale com o nosso SAC pelo
            telefone <a href="tel:+5511976437050">{SAC}</a>. Este é o nosso canal de atendimento
            ao titular de dados.
          </p>
        </section>

        <section>
          <h2>8. Alterações</h2>
          <p>
            Podemos atualizar esta política, por exemplo se o site passar a usar novos recursos.
            A data da última atualização fica sempre no topo desta página.
          </p>
        </section>
      </Content>
      <Footer />
    </Wrapper>
  )
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

const Content = styled.main`
  width: 100%;
  max-width: 800px;
  margin-top: 70px; /* altura da navbar fixa */
  padding: 5rem 2rem 6rem;

  header {
    text-align: center;
    margin-bottom: 3.5rem;

    h1 {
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
      margin: 0 auto 1.5rem auto;
    }

    .updated {
      color: var(--grey-500);
      font-size: 0.9rem;
    }
  }

  section {
    margin-bottom: 2.5rem;
  }

  h2 {
    font-size: 1.25rem;
    color: var(--primary-500);
    text-transform: none;
    margin-bottom: 0.75rem;
  }

  p,
  li {
    color: var(--grey-700);
    line-height: 1.7;
    font-size: 1rem;
  }

  ul {
    list-style: disc;
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }

  li {
    margin-bottom: 0.35rem;
  }

  a {
    color: var(--secondary-700);
    font-weight: 700;
  }

  @media (max-width: 600px) {
    padding: 3rem 1.25rem 4rem;
  }
`

export default PoliticaPrivacidade
