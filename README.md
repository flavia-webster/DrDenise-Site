# Site da Dra. Denise Pellegrini · v1 (versão de aprovação)

Site estático em HTML, CSS e JavaScript puros. Sem framework, sem etapa de build, sem dependências. Abre com dois cliques no `index.html` e funciona igual no Render.

**Esta é uma versão de aprovação.** Ela tem `noindex`, bloqueio no `robots.txt` e marcadores amarelos de pendência. Veja a seção "Publicação final" antes de colocar no ar de verdade.

## Estrutura

```
index.html, procedimentos.html, dra-denise.html, onde-atendo.html, contato.html, 404.html
robots.txt, sitemap.xml, site.webmanifest, favicon.svg, favicon.ico, apple-touch-icon.png
render.yaml                 configuração opcional do Render
css/base.css                cores da marca, fontes, tipografia
css/componentes.css         cabeçalho, rodapé, botões, cards, vídeo
css/pendencias.css          só o marcador amarelo .pendente
js/site.js                  números de WhatsApp, menu do celular, vídeo, ano do rodapé
assets/fonts/               Roboto e Roboto Slab (woff2, licença OFL)
assets/img/                 fotos em WebP
assets/video/               vídeo em loop e pôster
assets/marca/               assinaturas oficiais (SVG)
assets/og/                  imagem de compartilhamento 1200 x 630
PENDENCIAS.md               tudo o que falta confirmar
```

Cabeçalho e rodapé estão repetidos em cada página e são idênticos. Se mudar um, mude nas 6 páginas.

## Publicar no Render (passo a passo)

### Opção A: pelo GitHub (recomendada, facilita trocar versões)

1. Crie um repositório no GitHub (pode ser privado) e envie **o conteúdo deste zip** para a raiz do repositório. O `index.html` precisa ficar na raiz, não dentro de uma pasta.
2. Entre em https://dashboard.render.com e clique em **New +** > **Static Site**.
3. Conecte sua conta do GitHub e escolha o repositório.
4. Preencha:
   - **Name:** dra-denise-pellegrini
   - **Branch:** main
   - **Build Command:** deixe vazio
   - **Publish Directory:** `.` (um ponto, a raiz)
5. Clique em **Create Static Site**. Em um ou dois minutos o Render mostra o endereço `https://dra-denise-pellegrini.onrender.com` (ou parecido).

Alternativa: em **New +** > **Blueprint**, escolha o repositório. O Render lê o `render.yaml` e cria o site com os cabeçalhos já configurados.

### Opção B: sem GitHub

O Render cria sites estáticos a partir de um repositório Git (GitHub, GitLab ou Bitbucket). Se a pessoa não tiver repositório, o caminho mais simples é criar um no GitHub e usar **Add file > Upload files** no próprio site do GitHub, arrastando o conteúdo do zip. Depois siga a Opção A.

### Cabeçalhos e página 404

- O `render.yaml` define dois cabeçalhos: `X-Robots-Tag: noindex, nofollow` em todo o site (reforço do noindex nesta fase) e `Cache-Control` longo para `/assets/*`. Se o site for criado pelo painel (Opção A sem Blueprint), dá para cadastrar os mesmos cabeçalhos em **Settings > Headers**.
- **Página 404:** o arquivo `404.html` está na raiz. **Não foi criada nenhuma regra de rewrite** (uma regra que mande tudo para a 404 derrubaria as páginas que existem). Depois de publicar, teste abrindo um endereço que não existe, por exemplo `/pagina-que-nao-existe`. Se o Render não mostrar a nossa 404, a solução fica em **Settings > Redirects/Rewrites**, com uma regra só para caminhos inexistentes, nunca `/*` para `/404.html`.
- **Atenção:** a documentação do Render não pôde ser consultada durante a produção desta versão (o site render.com estava bloqueado na rede usada). A sintaxe do `render.yaml` (`runtime: static`, `staticPublishPath`, `headers` com `path`, `name` e `value`) segue o formato de Blueprint conhecido. Confira em https://render.com/docs/blueprint-spec e https://render.com/docs/static-sites antes da publicação final.
- **Cache:** com `max-age=31536000, immutable` em `/assets/*`, quem já abriu o site pode continuar vendo uma foto antiga se ela for trocada **com o mesmo nome**. Ao trocar uma foto, use um nome novo (por exemplo `retrato-jaleco-corpo-v2-640.webp`) e atualize o HTML.

### Apontar o domínio depois

1. No painel do site no Render: **Settings > Custom Domains > Add Custom Domain** e digite o domínio (por exemplo `www.dominio.com.br`).
2. O Render mostra o registro DNS a criar (em geral um `CNAME` para o endereço `.onrender.com`, e para o domínio sem `www` um registro `A` ou `ALIAS`). Crie esse registro onde o domínio está registrado (Registro.br, por exemplo).
3. O certificado HTTPS é emitido sozinho depois que o DNS propagar.
4. Troque `https://DOMINIO-A-CONFIRMAR/` pelo domínio real em todos os arquivos (HTML e `sitemap.xml`). Busque e substitua em todo o projeto.

### Trocar a versão

- **Com GitHub:** envie os arquivos novos para o repositório (commit na branch `main`). O Render publica sozinho em um ou dois minutos. Para voltar uma versão, use **Deploys** no painel e escolha **Rollback** numa versão anterior.
- Para mostrar uma versão sem tirar a atual do ar, crie outra branch e outro Static Site apontando para ela.

## Trocar os números de WhatsApp

Os números e as mensagens prontas ficam no começo de `js/site.js`:

```js
var WHATSAPP = {
  consultorio:   { numero: "5551993877345", mensagem: "Olá! Vim pelo site e gostaria de agendar..." },
  procedimentos: { numero: "5551996312499", mensagem: "Olá! Vim pelo site. Tenho indicação..." }
};
```

Use só dígitos: 55 (Brasil) + DDD + número. O JavaScript reescreve todos os links marcados com `data-wa="consultorio"` ou `data-wa="procedimentos"`.

Os links também estão escritos no HTML (para funcionar mesmo sem JavaScript). Depois de trocar no `site.js`, troque também no HTML com busca e substituição, por exemplo de `5551993877345` para o número novo, em todos os `.html`. Os números aparecem escritos para leitura em alguns textos, como "(51) 99387-7345": busque por eles também.

## Publicação final (retirar a marcação de aprovação)

1. **Noindex:** em cada um dos 6 arquivos `.html`, apague a linha
   `<meta name="robots" content="noindex, nofollow">` (e o comentário logo acima).
2. **robots.txt:** troque o conteúdo por:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://SEU-DOMINIO/sitemap.xml
   ```
3. **render.yaml / Headers do Render:** apague o bloco do `X-Robots-Tag` (ou o cabeçalho em Settings > Headers).
4. **Pendências:** depois que **todos** os marcadores tiverem resposta, apague a linha
   `<link rel="stylesheet" href="css/pendencias.css">` em cada página e o arquivo `css/pendencias.css`. Antes, busque `class="pendente"` no projeto: não pode sobrar nenhum.
5. **Domínio:** troque `https://DOMINIO-A-CONFIRMAR/` em tudo.
6. **Arquivos internos:** apague `README.md` e `PENDENCIAS.md` do repositório publicado (eles ficam acessíveis pelo endereço do site).
7. Envie o sitemap no Google Search Console.

## Trocar fotos

1. Use sempre a foto original, nunca captura de tela ou foto baixada do Instagram.
2. Gere WebP em qualidade 80, nas larguras usadas hoje (640 px e a largura original), com o mesmo padrão de nome: `nome-640.webp` e `nome-853.webp`. Ferramentas: Squoosh (https://squoosh.app), no navegador, ou `cwebp`.
3. Coloque em `assets/img/` e atualize no HTML o `src`, o `srcset`, o `width`, o `height` e o texto do `alt`.
4. Ajuste o enquadramento com `object-position` (no atributo `style` da imagem) para o rosto ficar no terço superior, sem cortes.
5. Nada de foto com paciente identificável, banco de imagem ou imagem gerada por IA.

## Privacidade

Esta versão não tem Analytics, Pixel, cookies, formulário nem conteúdo incorporado de terceiros (nem mapa). As fontes estão hospedadas no próprio site. Por isso não precisa de banner de cookies. Se entrar medição depois, entra com consentimento e política de privacidade.
