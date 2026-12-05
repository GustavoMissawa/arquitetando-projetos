# Arquitetando Projetos & Obras

[Landing page no GitHub Pages](https://gustavomissawa.github.io/arquitetando-projetos/)

Landing page responsiva em HTML, CSS e JavaScript. Para testar localmente, execute `python3 -m http.server 8000` na raiz e abra `http://localhost:8000`. A publicação usa a raiz de `main`.

## Identidade e conteúdo

- Logo, serviços, números e canais de contato publicados no [site institucional](https://arquitetandoprojetos.com.br/). Azul-marinho `#0A1D37` e magenta `#DB2777` constam na [folha de estilos da marca](https://arquitetandoprojetos.com.br/wp-content/uploads/elementor/css/post-6.css?ver=1792674642).
- Projetos selecionados a partir do perfil do escritório. [Apê Vista Tatuapé](https://www.instagram.com/p/DZQIYj7iYxL/), [Interiores na Mooca](https://www.instagram.com/p/DbBMfj8kVko/) e [Apartamento com cor](https://www.instagram.com/p/Dc4lxNviXV3/).
- A fachada e o estudo de materiais são imagens conceituais identificadas na página. O desenho em `facade.js` acompanha a mesma composição da fachada.
- O formulário abre uma mensagem preenchida no WhatsApp oficial para o visitante revisar e enviar. A escolha da etapa preenche o serviço indicado no orçamento.

## Direção visual e animação

- A abertura dá escala às imagens dos interiores do escritório e combina um título em duas linhas com troca manual de destaque. [Referência de abertura da ZHA](https://www.zha.com/).
- O portfólio apresenta cada projeto em grade ou índice, com nome, tipo e localização quando disponível. [Referência de organização do BIG](https://big.dk/).
- A galeria reúne três vistas de cada projeto. Use setas, miniaturas ou gesto de deslizar e troque de projeto dentro da mesma janela.
- [GSAP 3.15.1](https://github.com/greensock/GSAP) e [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) cuidam da entrada, dos fades e do movimento da abertura e da linha do processo. [Licença padrão do GSAP](https://gsap.com/standard-license/).
- O comparador usa Canvas 2D e um controle deslizante nativo. A página respeita a preferência de movimento reduzido. As fontes, os scripts e as imagens de prévia são servidos pela própria página.

## Publicações do Instagram

A seção mostra três prévias de publicações do [perfil oficial](https://www.instagram.com/arquitetando.projetos.obras/), com os respectivos links.

- [Lavabo com revestimento Atlas](https://www.instagram.com/p/DZ58nF-iWfF/), de 22 de junho de 2026.
- [Uma cozinha com toque vintage](https://www.instagram.com/p/DZqc9QjCSHX/), de 16 de junho de 2026.
- [Um quarto em tons terrosos](https://www.instagram.com/p/DVQ90uoABiN/), de 27 de fevereiro de 2026.

<details>
<summary>Imagem de fachada gerada para o comparador</summary>

`assets/imagens/estudo-fachada.webp` e `assets/imagens/estudo-fachada-mobile.webp`

Use case photorealistic-natural. Create one high-end architectural editorial photograph for a São Paulo architecture studio's single-page website, to pair with a hand-drawn drafting diagram of the SAME scene. An ORIGINAL fictional contemporary Brazilian residence, straight-on exterior seen from human eye level, very clean strongly readable geometry with distinct horizontal and vertical edges. One large floating pale board-formed concrete roof plane which extends left over a studio entrance and right across the front, one central floor-to-ceiling glazed bay with dark narrow mullions opening into warmly lit double-height living space, muted ipe timber vertical louvers on right. Dramatic deep cobalt-blue dusk sky in top quarter, golden room light viewed through glass, rose-pink late twilight low on the horizon, polished honed stone courtyard with long concrete joints, a few native plants only along extreme left and right margins. Realistic textured material, premium architectural monograph photograph with straight lines and exact verticals, restrained cinematic depth, not a rendering. The whole front façade must be in the frame, no major tree should occlude it, 4:3 landscape with composition filled to sides. Calm enough for a luxury portfolio. Keep foreground and roof structural edges distinctive for a diagram layer. No type, no logos, no watermarks, no persons or cars, no false sun flare.

</details>
