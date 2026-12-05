# Arquitetando Projetos & Obras

[Landing page no GitHub Pages](https://gustavomissawa.github.io/arquitetando-projetos/)

Landing page responsiva em HTML, CSS e JavaScript. Para testar localmente, execute `python3 -m http.server 8000` na raiz e abra `http://localhost:8000`. A publicação usa a raiz de `main`.

## Identidade e conteúdo

- Logo, serviços, números e canais de contato publicados no [site institucional](https://arquitetandoprojetos.com.br/). Azul-marinho `#0A1D37` e magenta `#DB2777` constam na [folha de estilos da marca](https://arquitetandoprojetos.com.br/wp-content/uploads/elementor/css/post-6.css?ver=1792674642).
- Projetos selecionados a partir do perfil do escritório. [Apê Vista Tatuapé](https://www.instagram.com/p/DZQIYj7iYxL/), [Interiores na Mooca](https://www.instagram.com/p/DbBMfj8kVko/) e [Apartamento com cor](https://www.instagram.com/p/Dc4lxNviXV3/).
- A fachada e o estudo de materiais são imagens conceituais identificadas na página. O desenho em `facade.js` acompanha a mesma composição da fachada.
- O formulário abre uma mensagem preenchida no WhatsApp oficial para o visitante revisar e enviar. A escolha da etapa preenche o serviço indicado no orçamento.

## Animação e interação

- As entradas da abertura e das seções combinam fade-in e deslocamento curto. Controles continuam disponíveis durante a animação.
- O botão **Explorar projetos** abre uma galeria com três vistas por projeto. As imagens adicionais vêm das mesmas publicações do portfólio. O visitante pode trocar de projeto, avançar com as setas, escolher miniaturas ou deslizar sobre a imagem.
- [GSAP 3.15.1](https://github.com/greensock/GSAP) e [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) cuidam da entrada e do progresso da linha do processo. [Licença padrão do GSAP](https://gsap.com/standard-license/).
- [Embla Carousel 8.6.0](https://github.com/davidjerleke/embla-carousel/tree/v8.6.0) organiza a galeria arrastável. A licença MIT acompanha a biblioteca em `assets/vendor/`.
- O comparador usa Canvas 2D e um controle deslizante nativo. A página respeita a preferência de movimento reduzido. As fontes e as bibliotecas são servidas pelo próprio site.
- Referência de movimento editorial em arquitetura. [Architecture Studio, Codrops](https://tympanus.net/codrops/2026/10/09/architecture-studio-astro-gsap/).

<details>
<summary>Imagem de fachada gerada para o comparador</summary>

`assets/imagens/estudo-fachada.webp` e `assets/imagens/estudo-fachada-mobile.webp`

Use case photorealistic-natural. Create one high-end architectural editorial photograph for a São Paulo architecture studio's single-page website, to pair with a hand-drawn drafting diagram of the SAME scene. An ORIGINAL fictional contemporary Brazilian residence, straight-on exterior seen from human eye level, very clean strongly readable geometry with distinct horizontal and vertical edges. One large floating pale board-formed concrete roof plane which extends left over a studio entrance and right across the front, one central floor-to-ceiling glazed bay with dark narrow mullions opening into warmly lit double-height living space, muted ipe timber vertical louvers on right. Dramatic deep cobalt-blue dusk sky in top quarter, golden room light viewed through glass, rose-pink late twilight low on the horizon, polished honed stone courtyard with long concrete joints, a few native plants only along extreme left and right margins. Realistic textured material, premium architectural monograph photograph with straight lines and exact verticals, restrained cinematic depth, not a rendering. The whole front façade must be in the frame, no major tree should occlude it, 4:3 landscape with composition filled to sides. Calm enough for a luxury portfolio. Keep foreground and roof structural edges distinctive for a diagram layer. No type, no logos, no watermarks, no persons or cars, no false sun flare.

</details>
