# Site do Instituto Vanessa Sena

Site institucional feito em HTML, CSS e JavaScript puro, sem depender de nenhum sistema externo. É leve, rápido, responsivo (funciona bem no celular) e fácil de manter.

## Estrutura dos arquivos

```
instituto-vanessa-sena/
├── index.html        → Página inicial (Home)
├── sobre.html        → Sobre Nós (história, missão, visão, valores)
├── servicos.html     → Lista de serviços
├── cursos.html       → Cursos & Imersões (Rainha Ensina)
├── blog.html         → Blog / Dicas
├── contato.html      → Contato (formulário + mapa)
├── favicon.svg       → Ícone do site (aba do navegador)
├── robots.txt        → Orientação para buscadores (Google)
├── sitemap.xml       → Mapa do site para o Google
├── midia/
│   ├── imersao-cachos-em-foco.mp4  → Vídeo promo da Imersão (home)
│   └── imersao-poster.jpg          → Imagem de capa do vídeo
├── imagens/          → Fotos do site (hoje com placeholders; troque pelas fotos reais)
├── IMAGENS-PARA-ADICIONAR.md → Guia: qual foto do Instagram salvar em cada arquivo
├── css/
│   └── estilo.css    → Todas as cores, fontes e o visual do site
├── js/
│   └── script.js     → Menu do celular, formulário e animações
└── LEIA-ME.md        → Este arquivo de instruções
```

## Como abrir o site no seu computador

Basta dar dois cliques no arquivo `index.html`. Ele abre no navegador. Todas as páginas estão ligadas entre si pelo menu.

## Como editar os textos

Abra o arquivo `.html` da página que quer mudar (ex: `sobre.html`) em qualquer editor de texto (Bloco de Notas, VS Code, etc.). Procure o texto que aparece no site e edite-o. Não mexa nas partes entre `<` e `>` (as etiquetas HTML), apenas no texto normal entre elas.

Exemplo: para mudar o título da Home, procure em `index.html` por:

```html
<h1>A beleza dos seus cachos começa aqui</h1>
```

e troque apenas a frase.

## Como trocar as imagens

Todas as imagens usam **placeholders** do site picsum.photos (imagens temporárias) para você substituir pelas fotos reais. Elas se parecem com:

```html
<img src="https://picsum.photos/seed/vanessa-sobre/700/560" alt="...">
```

Para colocar uma foto real:

1. Crie uma pasta chamada `imagens` dentro de `instituto-vanessa-sena`.
2. Coloque suas fotos lá (ex: `vanessa.jpg`).
3. Troque o endereço da imagem no HTML:

```html
<img src="imagens/vanessa.jpg" alt="Vanessa Sena">
```

A imagem grande do topo da Home e dos banners é definida no CSS. Para trocá-las, abra `css/estilo.css` e procure por `.hero` e `.banner-interno` — altere o endereço em `url('...')`.

## Como mudar as cores do site inteiro

Todas as cores estão no começo do arquivo `css/estilo.css`, dentro de `:root`. Mude o código de cor (ex: `#c9962f`) e o site inteiro se ajusta. As principais são:

- `--cor-dourado` → botões e detalhes
- `--cor-marrom` → títulos
- `--cor-creme` → fundos suaves

## Como atualizar telefone, WhatsApp e redes sociais

- **WhatsApp:** o número aparece em vários lugares como `5579999458663` (55 = Brasil, 79 = DDD). Use "localizar e substituir" no editor para trocar em todos os arquivos de uma vez, inclusive no arquivo `js/script.js` (constante `NUMERO_WHATSAPP`).
- **Instagram:** o perfil usado é `vanessa_sena_rainhadoscachos`. Se mudar, use "localizar e substituir" no editor.
- **Endereço:** procure por `Rua Porto da Folha, 1468`.
- **E-mail:** na página `contato.html` há um e-mail de exemplo (`contato@institutovanessasena.com.br`) para você substituir pelo oficial.

## Como adicionar um novo post no blog

No arquivo `blog.html`, copie um bloco inteiro que começa com `<article class="cartao post-card aparecer">` e termina com `</article>`, cole logo abaixo e edite a imagem, a data, o título e o texto.

## Links de agendamento

O site usa três canais de agendamento, todos extraídos da página oficial da Vanessa no sistema Dotto:

- **WhatsApp** (via principal): `https://wa.me/5579999458663` — sempre funciona.
- **Agendamento online (Dotto):** `https://dottovip.com.br/vanessasena/` — usado nos botões "Agendamento online" e no rodapé.
- **Área do Cliente (Dotto):** `https://dottovip.com.br/vanessasena/~/cliente/` — na página de Contato.

> **Atenção:** na análise feita, o agendamento online do Dotto estava **temporariamente desativado** (a página exibia "Este profissional não oferece mais agendamento online"). Enquanto estiver assim, oriente as clientes a agendar pelo WhatsApp. Se você reativar a agenda no Dotto, os botões já funcionarão automaticamente. Caso passe a usar outro sistema de agendamento, basta trocar o endereço `https://dottovip.com.br/vanessasena/` pelos novos links nos arquivos HTML.

## Como funciona o formulário de contato

Ao preencher e enviar, o formulário **abre o WhatsApp** com a mensagem já pronta para a cliente enviar. Não é preciso servidor nem e-mail configurado. O número usado está no arquivo `js/script.js` na constante `NUMERO_WHATSAPP`.

## Como publicar o site na internet

Por ser um site estático, a publicação é simples e há opções gratuitas:

1. **Netlify** (recomendado, gratuito): acesse app.netlify.com, arraste a pasta `instituto-vanessa-sena` para a tela e o site fica no ar em segundos.
2. **GitHub Pages** (gratuito): suba os arquivos para um repositório e ative o Pages nas configurações.
3. **Hospedagem tradicional** (Hostinger, HostGator etc.): envie os arquivos por FTP para a pasta pública. Para usar um domínio próprio (ex: institutovanessasena.com.br), contrate o domínio e aponte para a hospedagem.

## SEO (aparecer no Google)

Cada página já tem título e descrição próprios nas primeiras linhas do HTML (etiquetas `<title>` e `<meta name="description">`). Revise esses textos com as palavras que as clientes usariam para buscar (ex: "cabeleireiro para cachos em Aracaju").

## Identidade visual (preto + dourado)

O site foi aproximado da identidade do Instagram: **preto e dourado**, elegante. As áreas de destaque (topo das páginas, rodapé, chamada final e a seção da Imersão) ficaram escuras com dourado; o miolo de conteúdo continua claro para boa leitura. Todas as cores estão em `:root` no `css/estilo.css` — mude ali para ajustar o site inteiro.

## Imersão Cachos em Foco (evento na Home)

Foi criada uma seção do evento **Imersão Cachos em Foco – 2ª edição** (09 e 10 de agosto, 8h30 às 17h, SESC Atalaia – Aracaju), com o **vídeo promo** e três botões:

- **Ingresso individual:** https://pay.kiwify.com.br/qgRdlno
- **Ingresso casadinha (2):** https://pay.kiwify.com.br/b2G4lvD
- **Falar com a equipe:** https://wa.me/message/WLQQCS46G4SRJ1

Para editar datas, local, links ou trocar o vídeo: no `index.html` procure por `id="imersao"`. O vídeo fica em `midia/`. Quando o evento passar, é só apagar/ocultar essa seção (e o bloco de dados do evento no topo do `index.html`).

## Novidades desta versão (a partir da análise do Instagram)

- **Instagram corrigido:** o perfil real é **@vanessa_sena_rainhadoscachos** (o anterior estava errado). Foi atualizado em todas as páginas.
- **Prova social real:** a Home mostra "+48 mil seguidoras", número atual do Instagram.
- **Posicionamento:** o site agora reforça que a Vanessa é **especialista + educadora técnica**, não só um salão — reflete a bio ("Especialista em Cachos & Educadora técnica").
- **Nova página Cursos & Imersões (`cursos.html`)**, com o método "Rainha Ensina": imersões, workshops, aula para clientes e palestras/eventos. Já está no menu.
- **Seção Transformações** (antes/depois) na Home, com link para o destaque do Instagram.
- **SEO e robustez:** favicon, dados estruturados para o Google (negócio local, profissional e curso), `sitemap.xml`, `robots.txt`, imagem de compartilhamento (og:image) e acessibilidade do menu.
- **Correção importante:** o conteúdo do site já não "some" caso o JavaScript falhe (antes ele começava invisível e dependia do script para aparecer).

## Resumo do que substituir antes de publicar

- [ ] Fotos reais no lugar dos placeholders (Home, Serviços, Cursos, Transformações, Blog)
- [ ] Imagem de compartilhamento: criar uma foto 1200x630 e apontar a tag `og:image` do `index.html` para ela (hoje aponta para o favicon)
- [ ] E-mail oficial na página de contato
- [ ] Horário de atendimento real (página de contato)
- [ ] Confirmar os números da Home (anos de experiência, profissionais formadas)
- [ ] Depoimentos reais de clientes (Home) — dá para usar prints do destaque "Depoimentos" do Instagram
- [ ] Confirmar telefone, endereço (e CEP) e link de agendamento
- [ ] Trocar o domínio de exemplo em `robots.txt` e `sitemap.xml` pelo endereço real após publicar
- [ ] Datas e valores reais das turmas na página de Cursos
