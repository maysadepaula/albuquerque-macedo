# Albuquerque Macedo

Site institucional com páginas independentes, construído com HTML, CSS e JavaScript. Um gerador em Node.js monta o cabeçalho, o rodapé e os conteúdos compartilhados. O resultado em `dist/` é estático e pode ser publicado no GitHub Pages.

## Visualizar no computador

Requer Node.js 22 ou superior. O projeto usa os recursos nativos do Node e dispensa instalação de dependências.

```sh
npm run dev
```

Abra http://localhost:4173. Depois de editar arquivos, rode `npm run build` e atualize a página. Para encerrar o servidor, use Ctrl+C.

```sh
npm run build
npm run check
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub com a branch principal `main`.
2. Envie os arquivos deste projeto, incluindo a pasta `.github`.
3. No repositório, abra **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
4. Em **Actions**, execute **Publicar site no GitHub Pages**, ou envie uma nova alteração para `main`.
5. Após a conclusão do workflow, o endereço aparece em **Settings → Pages** e no ambiente `github-pages`.

Os links são relativos e funcionam também sob o caminho do repositório, como `usuario.github.io/albuquerque-macedo/`. Cada página abre diretamente por sua própria URL.

Para enviar pelo terminal, dentro desta pasta, depois de criar o repositório:

```sh
git init -b main
git add .
git commit -m "Criar site institucional Albuquerque Macedo"
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Alternativa com o GitHub CLI autenticado, após o commit local:

```sh
gh repo create albuquerque-macedo --public --source=. --remote=origin --push
```

## Editar conteúdos e identidade

- `src/content.mjs` — dados de contato, redes sociais, textos das áreas, profissionais e artigos.
- `src/pages.mjs` — estrutura e componentes HTML de todas as páginas.
- `public/assets/styles.css` — cores em `:root`, fontes, espaçamentos e versões responsivas.
- `public/assets/main.js` — menu acessível, busca e filtros do blog, compartilhamento e formulário.
- `public/assets/images/` — fotografia de Brasília e sua versão reduzida.

As fontes são locais. O site não depende de CDN ou de carregamento remoto de imagens.

## Materiais para a versão final

A direção visual em azul profundo e verde suave é uma proposta para apresentação. A marca tipográfica é provisória. Os retratos da equipe são representados por espaços com as iniciais, sem utilização de imagens de pessoas de terceiros.

O telefone, e-mail, redes sociais e endereço podem ser preenchidos em `site`. O botão flutuante do WhatsApp usa o número e a apresentação definidos em `site.whatsapp`. O endereço tem espaço previsto para 2027. Os reconhecimentos ficam exclusivamente no perfil da Rebeca e devem ser preenchidos em `team[0].recognitions`, com as menções confirmadas pelo escritório.

Os três artigos são prévias editoriais identificadas no site. Substitua pelos textos jurídicos aprovados, incluindo autoria e data, antes da publicação definitiva.

O modo `site.preview: true` mantém `noindex, nofollow` e `robots.txt` com bloqueio de rastreamento. Isso evita indexação intencional da apresentação, mas o endereço publicado continua acessível a quem tiver o link. Na versão definitiva, defina `preview: false` e configure `SITE_URL` com o domínio, sem barra final, para gerar canonical e sitemap.

## Formulário

Como o endereço institucional ainda não foi informado, a apresentação permite preencher o formulário e abrir uma prévia copiável. O site informa que a mensagem ainda não foi enviada.

Para ativar o envio, preencha `site.formEndpoint` com um endpoint HTTPS que aceite um POST JSON no formato abaixo e retorne HTTP 2xx apenas após confirmar o recebimento. O endpoint deve aceitar a origem do site via CORS e implementar validação, proteção contra abuso e entrega ao e-mail do escritório no servidor.

```json
{
  "name": "Nome completo",
  "email": "pessoa@exemplo.com",
  "message": "Descrição da demanda"
}
```

Se apenas `site.email` estiver configurado, o formulário abre o aplicativo de e-mail do visitante com um rascunho preenchido. O visitante confirma o envio no próprio aplicativo. O GitHub Pages hospeda arquivos estáticos. O recebimento automático exige um serviço de formulários ou backend conectado ao endpoint.

## Créditos

A fotografia do Palácio Itamaraty é de Eurico Zimbres, disponível no [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Itamaraty_Palace.jpg) sob [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/). Foram aplicados redimensionamento, compressão e enquadramento por CSS. As adaptações da fotografia seguem a mesma licença. O crédito também aparece na página `creditos.html`.

Inter e DM Sans são distribuídas sob a SIL Open Font License. Os respectivos arquivos de licença acompanham as fontes em `public/assets/fonts/`.

A fotografia do Congresso Nacional é de [Fbaraglia](https://commons.wikimedia.org/wiki/File:Congresso_Nacional_Bras%C3%ADlia.jpg), disponibilizada em domínio público. A imagem de Lisboa é de [acediscovery](https://commons.wikimedia.org/wiki/File:LisbonSkyline.jpg), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ambas foram redimensionadas e comprimidas, com enquadramento e tratamento de cor aplicados por CSS. Seus créditos também constam na página do site.

O ícone do WhatsApp é da biblioteca Bootstrap Icons, distribuída sob licença MIT. A licença está em `public/assets/BootstrapIcons-LICENSE.txt`.
