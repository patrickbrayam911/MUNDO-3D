import React from 'react';
import ScrollWorld from './components/ScrollWorld.jsx';

const PHONE = '554187246128';
const whatsapp = (message = 'Olá, Patrick! Vi a demonstração do mundo 3D e quero um site assim para o meu negócio.') =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

function ContactLink({ children, className = '', message }) {
  return (
    <a className={`button ${className}`} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
      {children}<span aria-hidden="true">↗</span>
    </a>
  );
}

// No GitHub Pages o site fica em /MUNDO-3D/: todos os arquivos usam o caminho base do Vite.
const BASE = import.meta.env.BASE_URL;

// ---------------------------------------------------------------------------
// O voo: 5 cenas (imagens) ligadas por 4 transições em vídeo, no computador e no celular.
// As cenas são recortes de um panorama único (ver prompts.md).
// ---------------------------------------------------------------------------
const scene = name => ({ still: `${BASE}mundo/${name}.webp`, stillMobile: `${BASE}mundo/${name}-m.webp` });

const world = {
  hint: 'role para voar',
  nav: false,
  atmosphere: false,
  diveScroll: 1.25,
  connScroll: 1.35,
  crossfade: 0.1,
  sections: [
    {
      id: 'bairro', label: 'Início', ...scene('bairro'), accent: '#00d4ff', scroll: 1.1,
      eyebrow: 'Patrick Borges · desenvolvimento web',
      title: 'Sites que vendem para pequenos negócios.',
      highlight: 'vendem',
      body: 'Seu cliente procura no celular. Eu coloco o seu negócio lá: rápido, bonito e pronto para chamar no WhatsApp.',
      tags: ['Design sob medida', 'Atendimento direto'],
    },
    {
      id: 'oficina', label: 'Como funciona', ...scene('oficina'), accent: '#c084fc',
      eyebrow: 'Como funciona',
      title: 'Do briefing ao ar, sem enrolação.',
      body: 'Você conta como é o seu negócio, recebe uma proposta clara e eu desenho, programo e publico.',
      tags: ['Proposta antes de começar', 'Contato direto comigo'],
    },
    {
      id: 'vitrine', label: 'Vitrine', ...scene('vitrine'), accent: '#ffb547',
      eyebrow: 'Vitrine',
      title: 'Um site com a cara de cada negócio.',
      body: 'Barbearia, hamburgueria, advocacia, estética, energia solar, automotivo, pet shop e pilates: cada negócio pede um jeito próprio de se apresentar.',
      tags: ['8 nichos atendidos', 'Identidade própria'],
    },
    {
      id: 'cliente', label: 'Resultado', ...scene('cliente'), accent: '#4ade80',
      eyebrow: 'O que o site faz por você',
      title: 'Quem visita, chama no WhatsApp.',
      body: 'Botão de conversa sempre à mão, carregamento rápido e layout pensado para o celular. O caminho até você fica curto.',
      tags: ['Carrega rápido', 'Feito para celular'],
    },
    {
      id: 'final', label: 'Contato', ...scene('final'), accent: '#00d4ff', scroll: 1.1,
      eyebrow: 'Demonstração · página 3D',
      title: 'Quer um site assim?',
      highlight: 'assim',
      body: 'Esta página é uma demonstração: cenas criadas com IA e uma câmera que voa enquanto você rola. Dá para fazer uma assim para o seu negócio.',
      cta: {
        primary: { label: 'Quero um site assim', href: whatsapp() },
        secondary: { label: 'Como foi feito', href: '#sobre' },
      },
    },
  ],
  connectors: [1, 2, 3, 4].map(i => `${BASE}mundo/vid/conn${i}.mp4`),
  connectorsMobile: [1, 2, 3, 4].map(i => `${BASE}mundo/vid/conn${i}-m.mp4`),
};

// ---------------------------------------------------------------------------
const facts = [
  ['01', 'Cinco cenas, um só mundo', 'As ilhas saem de um único panorama gerado com IA. Por isso a câmera desliza de uma para a outra, em vez de uma imagem se transformar na seguinte.'],
  ['02', 'A rolagem pilota o vídeo', 'Quatro transições em vídeo começam e terminam exatamente nas cenas. A rolagem controla o tempo do vídeo, quadro a quadro, para a frente e para trás.'],
  ['03', 'Filme próprio para o celular', 'No celular as ilhas ficam empilhadas e a câmera desce, com vídeos verticais (9:16) feitos para a tela em pé, e não um recorte da versão do computador.'],
  ['04', 'Leve e acessível', 'Sem WebGL: imagens WebP e vídeos MP4 que o navegador decodifica sem esforço. Com a opção do sistema "reduzir movimento", a página mostra só as imagens.'],
];

const stack = ['React + Vite', 'Motor scroll-world (MIT)', 'Imagens: GPT Image 2', 'Vídeos: Kling 3.0 (Higgsfield)', 'ffmpeg', 'Testes com Playwright'];

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#sobre">Pular para "Como foi feito"</a>
      <header className="header">
        <a href="#topo" className="brand" aria-label="Patrick Borges, voltar ao início">
          <span className="brand-wordmark">patrick <span>borges</span></span>
          <span className="brand-caption">sites para pequenos negócios</span>
        </a>
        <nav className="navigation" aria-label="Navegação principal">
          <a href="#sobre">Como foi feito</a>
        </nav>
        <ContactLink className="button-small">Fale comigo</ContactLink>
      </header>

      <main id="topo">
        <h1 className="sr-only">Mundo 3D: demonstração de página com voo de câmera, por Patrick Borges</h1>
        <ScrollWorld config={world} />

        <div className="after-world">
          <section id="sobre" className="section container">
            <div className="section-heading">
              <p className="eyebrow">Como foi feito</p>
              <h2>Uma página que se<br /><span className="muted">navega como um voo.</span></h2>
              <p className="section-description">
                Projeto de portfólio: uma demonstração de página 3D. Rolar a página pilota uma câmera
                que voa por cinco ilhas em miniatura, sem cortes.
              </p>
            </div>
            <ol className="facts">
              {facts.map(([n, title, text]) => (
                <li key={n} className="fact">
                  <span className="mono">{n}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <ul className="stack" aria-label="Tecnologias usadas">
              {stack.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section id="contato" className="contact-section">
            <div className="container">
              <p className="eyebrow">Sua próxima ideia começa aqui</p>
              <h2>Quer uma página assim<br /><span className="accent-gradient">para o seu negócio?</span></h2>
              <div className="contact-bottom">
                <p>Me conte o que você tem em mente. A conversa é direta comigo e sem compromisso.</p>
                <ContactLink>Chamar Patrick no WhatsApp</ContactLink>
              </div>
            </div>
          </section>

          <footer className="footer container">
            <a className="brand-wordmark" href="#topo" aria-label="Voltar ao início">patrick <span>borges</span></a>
            <p>© {new Date().getFullYear()} Patrick Borges · Curitiba, PR · Projeto de portfólio</p>
            <p className="footer-links">
              <a href="https://github.com/patrickbrayam911" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/patrick-borges-48641935a" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
