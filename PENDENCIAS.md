# Pendências do site v1 · Dra. Denise Pellegrini

Versão de aprovação, 03/12/2026. Nada aqui vai ao ar sem resposta.

> Este arquivo é de uso interno. Ele vai no zip, então fica acessível no endereço do Render enquanto estiver lá. Apague-o (e o README.md) na publicação final. No site, cada dado que falta aparece com o marcador amarelo `.pendente`.

## 1. Dados que faltam

Cada item corresponde a um marcador `<span class="pendente">` no site.

| # | Página | Onde | Texto do marcador | Quem responde |
|---|---|---|---|---|
| 1 | onde-atendo.html | Card Porto Alegre, Endereço | [endereço completo a confirmar] (rua, número e CEP do Centro Clínico PUCRS) | Dra. Denise / secretária |
| 2 | onde-atendo.html | Card Sapucaia do Sul, Endereço | [endereço completo a confirmar] | Dra. Denise / secretária |
| 3 | onde-atendo.html | Card Porto Alegre, Horário | [dias da semana e horário deste consultório a confirmar] | Dra. Denise |
| 4 | onde-atendo.html | Card Sapucaia do Sul, Horário | [dias da semana e horário deste consultório a confirmar] | Dra. Denise |
| 5 | onde-atendo.html | Card Porto Alegre | [link Ver no mapa, depois de confirmar o endereço] | Depende do item 1 |
| 6 | onde-atendo.html | Card Sapucaia do Sul | [link Ver no mapa, depois de confirmar o endereço] | Depende do item 2 |
| 7 | onde-atendo.html | Seção Convênios | [lista de convênios com nome a confirmar]. Até lá, só a frase aprovada | Dra. Denise / secretária |
| 8 | contato.html | Card Telefone | [confirmar se o fixo é do consultório ou de procedimentos] ((51) 3320-3494) | Dra. Denise |
| 9 | dra-denise.html | Formação, etapa PhD | [instituição e ano] do doutorado | Dra. Denise |
| 10 | dra-denise.html | Formação, Mini currículo | [universidade da graduação, residências, doutorado (instituição e ano), títulos de especialista e sociedades a confirmar] | Dra. Denise |
| 11 | dra-denise.html | Legenda da foto de equipe | [autorização de imagem dos colegas pendente] | Dra. Denise, com os 4 colegas da foto |
| 12 | index.html | Perguntas frequentes, "Preciso de encaminhamento?" | [resposta a confirmar com a Dra. Denise]. Essa pergunta ficou fora do FAQPage (JSON-LD) até ter resposta | Dra. Denise |
| 13 | procedimentos.html | Angioplastias complexas | [exemplos de casos complexos que a Dra. Denise quer citar] | Dra. Denise |

Fora do texto visível:

| # | Onde | Pendência |
|---|---|---|
| 14 | Todas as páginas, `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD, sitemap.xml | Domínio do site. Hoje está `https://DOMINIO-A-CONFIRMAR/`. Trocar por busca e substituição em todos os arquivos |
| 15 | JSON-LD (Physician) | Endereço, geo e telefone ficaram fora de propósito. Entram quando o endereço for confirmado |

## 2. Textos que dependem do OK da Dra. Denise

Todo texto que explica procedimento, exame, doença ou como ela atende é rascunho até ela aprovar (CFM 2.336/2023 e manual de marca, p. 19).

| Página | Seção | Texto |
|---|---|---|
| procedimentos.html | Topo | "São procedimentos feitos por dentro das artérias, com um cateter fino, guiados por raio X. Não é preciso abrir o peito." |
| procedimentos.html | #cateterismo | Os 3 parágrafos sobre o cateterismo, incluindo "contraste, um líquido que aparece no raio X" |
| procedimentos.html | #angioplastia | Os 3 parágrafos sobre balão, stent ("pequena malha de metal que mantém a artéria aberta") e caminho do cateter |
| procedimentos.html | #angioplastia-complexa | Os 2 parágrafos sobre anatomia mais difícil e evolução dos dispositivos |
| procedimentos.html | #tavi | "A TAVI é o implante de válvula aórtica por cateter. Ela trata a válvula aórtica doente sem cirurgia aberta." |
| procedimentos.html | #fop | "É o fechamento, por cateter, de uma pequena comunicação entre os átrios do coração chamada forame oval patente (FOP)." |
| procedimentos.html | Todos, "Quem indica?" | "A indicação é feita após avaliação médica e exames." |
| procedimentos.html | Feitos em equipe | "Dois procedimentos que a Dra. Denise realiza junto com a equipe de cardiologia intervencionista." |
| index.html | Procedimentos em destaque | Frase de abertura ("Exames e tratamentos feitos por dentro das artérias do coração. Cada um é explicado com calma, antes de qualquer decisão.") e a frase de cada card |
| index.html | Na sala de hemodinâmica | Título "Por dentro das artérias, sem abrir o peito", frase do vídeo e os 2 itens ("O cateter entra pelo braço..."; "A Dra. Denise explica antes o que vai ser feito, o porquê e o que esperar.") |
| index.html | Perguntas frequentes | Resposta de "O que faz um cardiologista intervencionista?" |
| dra-denise.html | Formação | "Conhecer o paciente como um todo vem antes do procedimento. Por isso, a formação começa pela clínica." |
| dra-denise.html | Atuação | "A conversa começa pela dúvida do paciente e termina com um próximo passo claro." |
| dra-denise.html | Valores | Descrições de Transparência e Resolutividade (adaptadas do manual de marca, p. 4) |
| dra-denise.html | Valores | "Fora do hospital, a Dra. Denise é maratonista." (confirmar se ela quer o detalhe no site) |
| onde-atendo.html | Hospitais | "Cateterismo, angioplastia, TAVI e fechamento de FOP são feitos em hospital, na sala de hemodinâmica." |
| contato.html | Aviso | "Em caso de dor no peito forte ou falta de ar, procure o pronto atendimento mais próximo ou ligue para o SAMU, no 192. O WhatsApp não é canal de emergência." |

## 3. Decisões em aberto

| # | Decisão | O que foi feito na v1 | Precisa de |
|---|---|---|---|
| 1 | **WhatsApp principal** | Botão principal (cabeçalho, barra do celular, chamadas): consultório (51) 99387-7345. Procedimentos (51) 99631-2499 para quem já tem indicação e para médicos que encaminham. Números em `js/site.js` | OK da Dra. Denise |
| 2 | **Favicon provisório** | Quadrado marinho com a letra "D" em Roboto Slab Bold branca (a letra foi tirada da assinatura oficial em curvas, sem redigitar). Não é logo nem símbolo | Manter até existir símbolo oficial num novo manual |
| 3 | **Foto de equipe** | Uma só, `equipe-01.jpg`, com legenda neutra e sem nomes, na página Dra. Denise. Os uniformes têm um bordado pequeno no peito; conferir se é da CardiArte | Autorização dos 4 colegas. Sem ela, apagar o bloco "Equipe" de dra-denise.html |
| 4 | **Domínio** | `https://DOMINIO-A-CONFIRMAR/` em canonical, Open Graph, JSON-LD e sitemap | Domínio e acesso ao DNS |
| 5 | **Seção para médicos que encaminham** | O wireframe é de outro cliente e não tem essa seção com esse nome. Ela entrou na Início no lugar da dobra 10 ("canal alternativo para outro público"), porque a maior parte dos pacientes chega por indicação. Para tirar, apagar a seção "Encaminhamento de pacientes" do index.html | Decisão: manter ou tirar |
| 6 | **Divergência: wireframe de outro cliente** | O wireframe recebido foi feito para outro projeto. Foi usado só como estrutura (ordem e hierarquia das seções), por orientação interna. Nenhum texto ou dado dele entrou no site | Ciência do head da conta |
| 7 | **Divergência: número de páginas** | O wireframe tem só a home. As outras 5 páginas seguem o enunciado | Nenhuma ação, só registro |
| 8 | **Divergência: formulário na chamada final** | O wireframe tem formulário; o enunciado proíbe. Ficou só o botão de WhatsApp | Nenhuma ação, só registro |
| 9 | **Títulos acima de 60 caracteres** | Os títulos do enunciado foram usados como estão. Três passam de 60: Início (71), Onde atendo (68) e Procedimentos (67). O Google pode cortar o fim | Decidir se encurta |
| 10 | **Medição** | Sem Analytics, Pixel ou cookies nesta versão. Medição com consentimento (e banner) entra depois | Decisão de ferramenta e política de privacidade |
| 11 | **Fotos com logo do hospital** | Os jalecos (`retrato-jaleco-corpo`, `retrato-jaleco-close`) e o avental da foto `atuacao-hemodinamica-mascara` têm o bordado do Hospital São Lucas PUCRS, pequeno. Não é selo aplicado pelo site, é a roupa dela | Confirmar se pode |
| 12 | **Nome da secretária** | O nome dela não aparece no site ("atendido pela secretária"), para não publicar dado pessoal de funcionária sem autorização | Se quiserem o nome, autorização dela |
| 13 | **Aviso de emergência (SAMU 192)** | Incluído na página Contato, porque o WhatsApp não é canal de emergência | OK da Dra. Denise |
