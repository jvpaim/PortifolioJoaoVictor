# Paim Software

Site institucional da **Paim Software**: *Tecnologia que conecta, soluções que impulsionam.*

Sites, sistemas web, apps sob medida, design e marketing.

## Estrutura

- `index.html`: página única (início, serviços, como funciona, projetos, sobre, contato)
- `css/style.css`: estilos, com os tokens de marca no topo (`--paim-navy`, `--paim-blue`, `--paim-light`)
- `js/main.js`: menu mobile, navbar ao rolar, ano do rodapé e link do WhatsApp
- `assets/brand/`: símbolo da marca, favicon e imagem de compartilhamento (`og-image.png`)
- `img/`: foto e imagens dos projetos (WebP)

## Como editar

- **Número/mensagem do WhatsApp:** altere `WHATSAPP_NUMBER` e `WHATSAPP_MESSAGE` no topo de `js/main.js`.
- **Novo projeto:** copie um bloco `<li class="project">` em `index.html` e adicione a imagem em `img/projetos/` (1200×675, WebP).
- **Cores:** altere as variáveis no topo de `css/style.css`.

Site estático: basta abrir `index.html` no navegador ou publicar no GitHub Pages.
