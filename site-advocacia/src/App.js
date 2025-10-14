import React from "react";
import "./App.css";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function App() {
  return (
    <div className="App">
      {/* Cabeçalho */}
      <header className="header">
        <div className="container">
          <h1>Advocacia André Bandeira e Associados</h1>
          <p className="contato">
            <FaPhoneAlt /> (61) 98525-9581 |{" "}
            <FaEnvelope /> contato@andrebandeiraadv.com.br
          </p>
          <nav className="menu">
            <a href="#inicio">Início</a>
            <a href="#quem-somos">Quem Somos</a>
            <a href="#areas">Áreas</a>
            <a href="#duvidas">Dúvidas</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      {/* Imagem moderna do escritório */}
      <section className="banner">
        <img
          src="https://images.unsplash.com/photo-1603791452906-9cd13d2d7d4c?auto=format&fit=crop&w=1350&q=80"
          alt="Escritório moderno"
        />
      </section>

      {/* Conteúdo principal */}
      <main>
        <section id="inicio">
          <h2>Bem-vindo ao nosso escritório</h2>
          <p>
            Atuamos com excelência nas áreas <b>Empresarial</b>, <b>Criminal</b> e{" "}
            <b>Digital</b>, sempre buscando soluções jurídicas modernas e eficazes.
          </p>
        </section>

        <section id="quem-somos">
          <h2>Quem Somos</h2>
          <p>
            A <b>Advocacia André Bandeira e Associados</b> é um escritório
            comprometido com a ética, a justiça e o sucesso de nossos clientes.
            Unimos experiência e inovação para alcançar os melhores resultados.
          </p>
        </section>

        <section id="areas">
          <h2>Áreas de Atuação</h2>
          <ul>
            <li><b>Empresarial:</b> suporte jurídico a empresas e empreendedores.</li>
            <li><b>Criminal:</b> defesa técnica em processos e investigações.</li>
            <li><b>Digital:</b> proteção de dados, crimes cibernéticos e direito digital.</li>
          </ul>
        </section>

        <section id="duvidas">
          <h2>Dúvidas Frequentes</h2>
          <p>• Como funciona uma consulta jurídica?</p>
          <p>• Posso enviar documentos digitalizados?</p>
        </section>

        <section id="clientes">
          <h2>O que nossos clientes dizem</h2>
          <blockquote>"Excelente atendimento e muita competência." — Maria S.</blockquote>
          <blockquote>"Profissionais incríveis e atenciosos." — João P.</blockquote>
          <blockquote>"Me ajudaram a resolver um caso difícil." — Lucas R.</blockquote>
          <blockquote>"Recomendo totalmente!" — Fernanda L.</blockquote>
        </section>
      </main>

      {/* Botão flutuante do WhatsApp */}
      <a
        href="https://wa.me/5561985259581"
        className="whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp size={32} />
      </a>

      {/* Rodapé */}
      <footer>
        <p>© 2025 Advocacia André Bandeira e Associados. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
