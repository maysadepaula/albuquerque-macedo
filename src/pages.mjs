import { site, areas, team, articles } from './content.mjs';

export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const e = escapeHtml;
const arrow = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.4"/></svg>';
const diagonal = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.4"/></svg>';
const areaHref = area => `atuacao-${area.slug}.html`;
const articleHref = article => `artigo-${article.slug}.html`;
const link = (href, label, className = 'text-link') => `<a class="${className}" href="${href}">${label}${arrow}</a>`;
const eyebrow = label => `<p class="eyebrow">${label}</p>`;

function brand() {
  return '<span class="brand-name">ALBUQUERQUE<span>MACEDO</span></span><span class="brand-caption">ADVOCACIA</span>';
}

function header(active) {
  const items = [['home', 'index.html', 'Início'], ['about', 'quem-somos.html', 'Quem somos'], ['practice', 'atuacao.html', 'Atuação'], ['blog', 'blog.html', 'Blog'], ['contact', 'contato.html', 'Contato']];
  return `<a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="site-header" data-header>
    <div class="container header-inner">
      <a href="index.html" class="brand" aria-label="Albuquerque Macedo — início">${brand()}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-navigation"><span class="menu-label">Menu</span><span class="menu-lines" aria-hidden="true"></span></button>
      <nav id="main-navigation" class="main-navigation" aria-label="Navegação principal">
        ${items.map(([key, href, label]) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}${key === 'contact' ? ' class="nav-contact"' : ''}>${label}${key === 'contact' ? diagonal : ''}</a>`).join('')}
      </nav>
    </div>
  </header>`;
}

function footer() {
  const email = site.email ? `<a href="mailto:${e(site.email)}">${e(site.email)}</a>` : '<span class="pending">E-mail institucional em atualização</span>';
  const phone = site.phone && site.phoneHref ? `<a href="tel:${e(site.phoneHref)}">${e(site.phone)}</a>` : '<span class="pending">Telefone em atualização</span>';
  const social = site.socials.length ? site.socials.map(profile => `<a href="${e(profile.url)}" rel="noopener noreferrer" target="_blank">${e(profile.label)} ${diagonal}</a>`).join('') : '<span class="pending">Perfis oficiais em atualização</span>';
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand"><a class="brand" href="index.html" aria-label="Albuquerque Macedo — início">${brand()}</a><p>Estratégia jurídica.<br>Visão institucional.</p></div>
        <div class="footer-column"><h2>Contato</h2>${phone}${email}<div class="footer-social"><h2>Redes sociais</h2>${social}</div></div>
        <div class="footer-column"><h2>Atendimento</h2><p>${site.address ? e(site.address) : 'Atendimento remoto'}</p>${site.address ? '' : `<p class="pending future-address">${e(site.futureAddress)}<br>Espaço reservado para o novo endereço.</p>`}</div>
        <div class="footer-column footer-navigation"><h2>Navegue</h2><a href="quem-somos.html">Quem somos</a><a href="atuacao.html">Atuação</a><a href="blog.html">Blog</a><a href="contato.html">Contato</a></div>
      </div>
      <div class="footer-bottom"><p>© ${new Date().getUTCFullYear()} Albuquerque Macedo. Todos os direitos reservados.</p><div><a href="creditos.html">Créditos das imagens</a><span>Design e desenvolvimento <span class="gim-signature">GIM DIGITAL</span></span></div></div>
      ${site.preview ? '<p class="presentation-note">Versão de apresentação · identidade e conteúdos em validação.</p>' : ''}
    </div>
  </footer>`;
}

function pageIntro({ category, title, description, back, image = false }) {
  return `<section class="page-intro${image ? ' page-intro-image' : ''}">
    ${image ? '<img class="intro-image" src="assets/images/itamaraty.jpg" alt="" width="1920" height="1248" fetchpriority="high">' : ''}
    <div class="container intro-content">${back ? `<a class="back-link" href="${back.href}"><span aria-hidden="true">←</span> ${back.label}</a>` : ''}${eyebrow(category)}<h1>${title}</h1><p class="intro-description">${description}</p></div>
  </section>`;
}

function areaCards(selected = areas) {
  return `<div class="area-grid">${selected.map(area => `<a class="area-card" href="${areaHref(area)}">
    <span class="area-card-category">${e(area.category)}</span><h3>${e(area.title)}</h3><p>${e(area.description)}</p><span class="area-card-link">Conheça a atuação<span class="circle-arrow">${diagonal}</span></span>
  </a>`).join('')}</div>`;
}

function articleCards(selected = articles) {
  return `<div class="article-grid" data-article-list>${selected.map((article, index) => `<article class="article-card" data-category="${e(article.category)}" data-search="${e(`${article.title} ${article.category} ${article.excerpt}`)}">
    <a class="article-image-link" href="${articleHref(article)}" tabindex="-1" aria-hidden="true"><img src="${e(article.image)}" alt="" width="960" height="624" loading="lazy" style="object-position:${article.imagePosition}" class="article-image image-treatment-${index}"><span class="image-arrow">${diagonal}</span></a>
    <div class="article-meta"><span>${e(article.category)}</span><span>Prévia editorial</span></div><h3><a href="${articleHref(article)}">${e(article.title)}</a></h3><p>${e(article.excerpt)}</p>${link(articleHref(article), 'Ler artigo')}
  </article>`).join('')}</div>`;
}

function cta() {
  return `<section class="contact-cta"><div class="container cta-inner"><div>${eyebrow('CONTATO')}<h2>Uma conversa é o<br>primeiro passo.</h2></div><div class="cta-copy"><p>Conte com uma atuação próxima, atenta ao contexto e às particularidades da sua demanda.</p>${link('contato.html', 'Fale com o escritório', 'button button-light')}</div></div></section>`;
}

function home() {
  return `<section class="home-hero" aria-labelledby="hero-title">
    <img class="hero-image" src="assets/images/itamaraty.jpg" width="1920" height="1248" alt="" fetchpriority="high">
    <div class="hero-shade"></div>
    <div class="container hero-content">${eyebrow('ADVOCACIA BOUTIQUE')}<h1 id="hero-title">Advocacia estratégica<br>em questões <em>complexas.</em></h1><p class="hero-description">Atuação jurídica e legislativa em temas que exigem experiência com tribunais, regulação e relações institucionais.</p>${link('atuacao.html', 'Conheça nossa atuação', 'button button-light')}<div class="hero-bottom"><a href="#atuacao" class="discover-link">Explore o escritório <span aria-hidden="true">↓</span></a><span class="hero-location">PALÁCIO ITAMARATY · BRASÍLIA</span></div></div>
  </section>
  <section class="credentials" aria-label="Trajetória e experiência"><div class="container credentials-grid">
    <div><h2>Cerca de <span>20 anos</span></h2><p>de atuação de Rebeca na advocacia<br>e em relações governamentais.</p></div>
    <div><h2>Ciência Política</h2><p>Formação que complementa a análise<br>jurídica dos processos decisórios.</p></div>
    <div><h2>Participação direta</h2><p>De Rebeca na condução e na supervisão<br>dos trabalhos do escritório.</p></div>
  </div></section>
  <section class="section practice-section" id="atuacao"><div class="container"><div class="section-heading"><div>${eyebrow('NOSSA ATUAÇÃO')}<h2>Especialização que<br>amplia <em>perspectivas.</em></h2></div><p>Três frentes de atuação, conectadas pelo rigor técnico e pela leitura estratégica de cada contexto.</p></div>${areaCards()}</div></section>
  <section class="section about-section"><div class="container about-grid"><figure class="architecture-figure"><img src="assets/images/itamaraty-small.jpg" alt="Arcos e fachada do Palácio Itamaraty, em Brasília" width="960" height="624" loading="lazy"><figcaption>Brasília · contexto institucional</figcaption></figure><div class="about-copy">${eyebrow('QUEM SOMOS')}<h2>Experiência, proximidade<br>e visão <em>estratégica.</em></h2><p>O Albuquerque Macedo é um escritório de advocacia boutique, com atendimento especializado e participação direta de Rebeca Albuquerque na condução dos trabalhos.</p><p>A experiência em advocacia, relações governamentais e Ciência Política orienta a atuação em questões jurídicas e legislativas complexas.</p>${link('quem-somos.html', 'Conheça o escritório e a equipe')}</div></div></section>
  <section class="section home-blog"><div class="container"><div class="section-heading"><div>${eyebrow('BLOG')}<h2>Um olhar sobre<br>o que <em>importa.</em></h2></div>${link('blog.html', 'Todos os artigos')}</div>${articleCards()}</div></section>
  ${cta()}`;
}

function teamCard(person) {
  const portrait = person.photo ? `<img src="${e(person.photo)}" width="680" height="800" alt="${e(person.name)}" loading="lazy">` : `<div class="portrait-placeholder" role="img" aria-label="Espaço para o retrato de ${e(person.name)}"><span class="portrait-initials" aria-hidden="true">${e(person.initials)}</span><span class="portrait-note">Retrato profissional em produção</span></div>`;
  const recognitions = person.initials === 'RA' ? `<div class="profile-recognitions"><h4>Reconhecimentos profissionais</h4>${person.recognitions.length ? `<ul>${person.recognitions.map(item => `<li>${e(item.entity)} · ${e(item.category)} · ${e(item.year)}</li>`).join('')}</ul>` : '<p>Espaço reservado para menções da trajetória individual, após confirmação da atribuição e das condições de uso.</p>'}</div>` : '';
  return `<article class="team-card"><div class="portrait">${portrait}</div><h3>${e(person.name)}</h3><p>${e(person.bio || 'Perfil profissional em atualização.')}</p>${person.detail ? `<p>${e(person.detail)}</p>` : ''}${recognitions}</article>`;
}

function about() {
  return `${pageIntro({ category: 'QUEM SOMOS', title: 'Experiência que orienta.<br>Proximidade que <em>conecta.</em>', description: 'Advocacia boutique com atendimento especializado e envolvimento direto de Rebeca Albuquerque nos trabalhos.', image: true })}
  <section class="section"><div class="container story-grid"><div>${eyebrow('O ESCRITÓRIO')}<h2>Uma nova fase.<br>Uma trajetória <em>consistente.</em></h2></div><div class="prose"><p class="lead">O Albuquerque Macedo marca uma nova fase profissional de Rebeca Albuquerque, após cerca de 20 anos de atuação na advocacia e em relações governamentais.</p><p>Sua formação também em Ciência Política complementa a experiência com processos legislativos e regulatórios. Essa combinação orienta um trabalho atento à complexidade das questões jurídicas e aos ambientes em que elas se desenvolvem.</p><p>A atuação boutique se traduz em atendimento especializado, proximidade com os clientes e participação direta de Rebeca na condução e na supervisão dos trabalhos.</p></div></div></section>
  <section class="section team-section" id="equipe"><div class="container"><div class="section-heading"><div>${eyebrow('NOSSA EQUIPE')}<h2>Pessoas à frente<br>de cada <em>estratégia.</em></h2></div><p>Conheça os profissionais que integram o Albuquerque Macedo.</p></div><div class="team-grid">${team.map(teamCard).join('')}</div></div></section>${cta()}`;
}

function practice() {
  return `${pageIntro({ category: 'ÁREAS DE ATUAÇÃO', title: 'Especialização para<br>contextos <em>complexos.</em>', description: 'Três frentes de atuação jurídica, com atenção às particularidades de cada demanda e ao contexto institucional em que ela se desenvolve.' })}
  <section class="section"><div class="container">${areaCards()}</div></section>${cta()}`;
}

function areaPage(area) {
  const related = articles.find(article => article.area === area.slug);
  return `${pageIntro({ category: area.category.toLocaleUpperCase('pt-BR'), title: e(area.title), description: e(area.description), back: { href: 'atuacao.html', label: 'Áreas de atuação' } })}
  <section class="section"><div class="container service-layout"><aside class="service-aside"><h2>Áreas de atuação</h2><nav aria-label="Áreas de atuação">${areas.map(item => `<a href="${areaHref(item)}"${item.slug === area.slug ? ' aria-current="page"' : ''}>${e(item.short)}${arrow}</a>`).join('')}</nav></aside>
  <div class="service-main">${eyebrow('COMO ATUAMOS')}<h2>Estratégia e atenção<br>a cada <em>contexto.</em></h2><p class="lead">${e(area.introduction)}</p><div class="service-features">${area.services.map(service => `<article><h3>${e(service.title)}</h3><p>${e(service.text)}</p></article>`).join('')}</div><div class="topics"><h3>Temas de atuação</h3><ul>${area.topics.map(topic => `<li>${e(topic)}</li>`).join('')}</ul></div></div></div></section>
  <section class="related-section"><div class="container related-inner"><div>${eyebrow('NO BLOG')}<h2>Amplie a perspectiva.</h2></div><a href="${articleHref(related)}" class="related-article"><span>${e(related.category)}</span><h3>${e(related.title)}</h3>${arrow}</a></div></section>${cta()}`;
}

function blog() {
  return `${pageIntro({ category: 'BLOG', title: 'Direito, contexto<br>e <em>perspectivas.</em>', description: 'Um espaço para artigos e análises sobre os temas que fazem parte da atuação do escritório.' })}
  <section class="section blog-section"><div class="container"><div class="blog-tools"><div class="blog-filters" role="group" aria-label="Filtrar artigos por tema"><button class="filter-button" type="button" aria-pressed="true" data-filter="all">Todos</button>${articles.map(article => `<button class="filter-button" type="button" aria-pressed="false" data-filter="${e(article.category)}">${e(article.category)}</button>`).join('')}</div><label class="search-field"><span class="sr-only">Buscar artigos</span><input type="search" placeholder="Buscar artigos" data-search-input autocomplete="off"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="1.4"/></svg></label></div>
  <p class="editorial-note">Prévia editorial. Os artigos demonstram a apresentação dos conteúdos e serão substituídos pelos textos aprovados pelo escritório.</p><p class="sr-only" aria-live="polite" data-search-status></p>${articleCards()}<div class="empty-state" data-empty-state hidden><h2>Nenhum artigo encontrado.</h2><p>Tente outro termo ou explore todos os temas.</p><button class="text-link" type="button" data-clear-filters>Limpar busca ${arrow}</button></div></div></section>`;
}

function articlePage(article) {
  return `<div class="reading-progress" aria-hidden="true"><span data-reading-progress></span></div>${pageIntro({ category: e(article.category.toLocaleUpperCase('pt-BR')), title: e(article.title), description: e(article.excerpt), back: { href: 'blog.html', label: 'Voltar ao blog' } })}
  <section class="section article-section"><div class="container article-layout"><aside class="article-aside"><span class="eyebrow">PRÉVIA EDITORIAL</span><p>Albuquerque Macedo</p><span>${e(article.readingTime)}</span><button type="button" class="text-link share-button" data-share>Compartilhar artigo ${diagonal}</button><span class="share-status" role="status" data-share-status></span></aside><article class="article-body" data-article-body><p class="editorial-note">Conteúdo demonstrativo para apresentação do site. Texto final sujeito à validação do escritório.</p>${article.sections.map(section => `<h2>${e(section.title)}</h2>${section.paragraphs.map(paragraph => `<p>${e(paragraph)}</p>`).join('')}`).join('')}<div class="article-end"><span>Conheça nossa atuação relacionada</span>${link(areaHref(areas.find(area => area.slug === article.area)), e(areas.find(area => area.slug === article.area).short))}</div></article></div></section>${cta()}`;
}

function contact() {
  return `${pageIntro({ category: 'CONTATO', title: 'Vamos conversar<br>sobre a sua <em>demanda.</em>', description: 'O primeiro passo é conhecer o seu contexto. Entre em contato com o escritório.' })}
  <section class="section contact-section"><div class="container contact-layout"><div class="contact-information">${eyebrow('FALE COM O ESCRITÓRIO')}<h2>Um atendimento<br>próximo, desde<br>o <em>primeiro contato.</em></h2><div class="contact-detail"><h3>E-mail</h3>${site.email ? `<a href="mailto:${e(site.email)}">${e(site.email)}</a>` : '<p>E-mail institucional em atualização</p>'}</div><div class="contact-detail"><h3>Telefone</h3>${site.phone && site.phoneHref ? `<a href="tel:${e(site.phoneHref)}">${e(site.phone)}</a>` : '<p>Telefone em atualização</p>'}</div><div class="contact-detail"><h3>Atendimento</h3><p>${e(site.address || 'Atendimento remoto')}</p>${!site.address ? `<p class="small-text">${e(site.futureAddress)}</p>` : ''}</div></div>
    <div class="contact-form-wrap"><h2>Envie uma mensagem</h2><p>Preencha os campos abaixo e apresente brevemente a sua demanda.</p>
    ${!site.formEndpoint && !site.email ? '<p class="form-note">Nesta versão de apresentação, você pode pré-visualizar a mensagem. O envio será ativado com os dados oficiais do escritório.</p>' : ''}
    <noscript><p>Ative o JavaScript para utilizar o formulário. Você também pode utilizar os canais institucionais apresentados nesta página.</p></noscript>
    <form class="contact-form" data-contact-form data-endpoint="${e(site.formEndpoint || '')}" data-email="${e(site.email || '')}"><fieldset disabled data-form-fields><legend class="sr-only">Dados de contato e mensagem</legend>
      <label for="contact-name">Nome completo <span aria-hidden="true">*</span></label><input id="contact-name" name="name" autocomplete="name" required minlength="2" maxlength="150" placeholder="Seu nome completo">
      <label for="contact-email">E-mail <span aria-hidden="true">*</span></label><input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="seu@email.com">
      <label for="contact-message">Descreva sua demanda <span aria-hidden="true">*</span></label><textarea id="contact-message" name="message" required minlength="10" maxlength="5000" rows="5" placeholder="Como podemos ajudar?"></textarea>
      <div class="form-trap" aria-hidden="true"><label for="contact-website">Website</label><input id="contact-website" name="website" tabindex="-1" autocomplete="off"></div>
      <p class="form-hint">Campos com * são obrigatórios. As informações serão utilizadas para responder à sua solicitação.</p>
      <button class="button button-dark" type="submit">${!site.formEndpoint && !site.email ? 'Pré-visualizar mensagem' : 'Enviar mensagem'} ${arrow}</button><p class="form-status" role="status" aria-live="polite" data-form-status></p>
    </fieldset></form>
    </div></div></section>
    <dialog class="message-dialog" data-message-dialog aria-labelledby="message-dialog-title"><div class="dialog-heading"><h2 id="message-dialog-title">Sua mensagem para o escritório</h2><button type="button" data-dialog-close class="dialog-close" aria-label="Fechar prévia">×</button></div><p>Prévia de apresentação. A mensagem ainda não foi enviada.</p><pre data-message-preview></pre><button type="button" class="button button-dark" data-copy-message>Copiar mensagem ${arrow}</button><p role="status" data-copy-status></p></dialog>`;
}

function credits() {
  return `${pageIntro({ category: 'CRÉDITOS', title: 'Imagem e <em>contexto.</em>', description: 'Créditos dos materiais utilizados nesta apresentação.' })}<section class="section"><div class="container prose credits-copy"><h2>Palácio Itamaraty, Brasília</h2><p>Fotografia de Eurico Zimbres, de 19 de janeiro de 2006, disponibilizada no Wikimedia Commons.</p><p><a href="https://commons.wikimedia.org/wiki/File:Itamaraty_Palace.jpg" target="_blank" rel="noopener noreferrer">Ver fotografia original</a> · <a href="https://creativecommons.org/licenses/by-sa/2.5/" target="_blank" rel="noopener noreferrer">Licença CC BY-SA 2.5</a></p><h2>Congresso Nacional, Brasília</h2><p>Fotografia de Fbaraglia, disponibilizada em domínio público.</p><p><a href="https://commons.wikimedia.org/wiki/File:Congresso_Nacional_Bras%C3%ADlia.jpg" target="_blank" rel="noopener noreferrer">Ver fotografia original e declaração de domínio público</a></p><h2>Lisboa, Portugal</h2><p>Fotografia de acediscovery, de 15 de maio de 2018, disponibilizada no Wikimedia Commons.</p><p><a href="https://commons.wikimedia.org/wiki/File:LisbonSkyline.jpg" target="_blank" rel="noopener noreferrer">Ver fotografia original</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">Licença CC BY 4.0</a></p><p>As imagens foram redimensionadas e comprimidas. Os enquadramentos e tratamentos de cor são aplicados por CSS na apresentação do site. As adaptações da fotografia do Itamaraty seguem a licença CC BY-SA 2.5.</p><h2>Tipografia</h2><p>DM Sans e Inter, distribuídas sob a SIL Open Font License. As licenças acompanham os arquivos locais das fontes.</p><p>A arquitetura retratada é uma referência ao contexto institucional e internacional da atuação do escritório.</p></div></section>`;
}

export const pages = [
  { file: 'index.html', title: 'Advocacia estratégica', active: 'home', body: home },
  { file: 'quem-somos.html', title: 'Quem somos', active: 'about', body: about },
  { file: 'atuacao.html', title: 'Áreas de atuação', active: 'practice', body: practice },
  ...areas.map(area => ({ file: areaHref(area), title: area.title, description: area.description, active: 'practice', body: () => areaPage(area) })),
  { file: 'blog.html', title: 'Blog', active: 'blog', body: blog },
  ...articles.map(article => ({ file: articleHref(article), title: article.title, description: article.excerpt, active: 'blog', body: () => articlePage(article) })),
  { file: 'contato.html', title: 'Contato', active: 'contact', body: contact },
  { file: 'creditos.html', title: 'Créditos', active: '', body: credits },
  { file: '404.html', title: 'Página não encontrada', active: '', body: () => `<section class="section not-found"><div class="container">${eyebrow('PÁGINA NÃO ENCONTRADA')}<h1>Vamos encontrar<br>outro <em>caminho.</em></h1><p>O endereço que você acessou pode ter sido alterado.</p>${link('index.html', 'Voltar ao início', 'button button-dark')}</div></section>` },
];

export function renderPage(page, assetVersion = '') {
  const title = `${page.title} | ${site.name}`;
  const canonical = site.url ? `${site.url.replace(/\/$/, '')}/${page.file === 'index.html' ? '' : page.file}` : '';
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  ${page.file === '404.html' ? `<base href="${site.url ? e(site.url.replace(/\/$/, '') + '/') : '/'}">` : ''}
  <title>${e(title)}</title><meta name="description" content="${e(page.description || site.description)}">
  <meta name="theme-color" content="#102c3b"><meta name="color-scheme" content="light">
  <meta name="robots" content="${site.preview || page.file === '404.html' ? 'noindex, nofollow' : 'index, follow'}">
  <meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(page.description || site.description)}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${e(site.name)}">
  ${canonical ? `<link rel="canonical" href="${e(canonical)}"><meta property="og:url" content="${e(canonical)}"><meta property="og:image" content="${e(site.url.replace(/\/$/, ''))}/assets/images/itamaraty.jpg">` : ''}
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/dm-sans-medium.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="assets/fonts/inter-regular.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="assets/styles.css?v=${assetVersion}"><script>document.documentElement.classList.add('js');</script><script src="assets/main.js?v=${assetVersion}" defer></script>
</head>
<body class="page-${page.active || 'other'}">${header(page.active)}<main id="conteudo" tabindex="-1">${page.body().replaceAll('<br>', '<br> ')}</main>${footer()}</body>
</html>`;
}
