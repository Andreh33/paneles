import type { PortugueseGuide } from "./types";

/** Conteúdo adaptado para Portugal; valores de projeto dependem do modelo. */
export const guidesDecember2026: PortugueseGuide[] = [
  {
    slug: "condensacao-painel-sandwich",
    sourceSlug: "condensacion-panel-sandwich",
    title: "Condensação no painel sandwich: causas e diagnóstico",
    description: "Distingua condensação de infiltrações numa cobertura de painel sandwich. Saiba que dados recolher, como avaliar juntas e quando rever a ventilação.",
    excerpt: "Gotas no interior podem resultar de humidade, pontes térmicas ou entrada de chuva. Identificar a origem evita selagens que não resolvem o problema.",
    quickAnswer: "O isolamento do painel reduz o arrefecimento da face interior, mas não garante ausência de condensação. A humidade do espaço, a ventilação, os encontros e a continuidade do isolamento devem ser avaliados em conjunto. Primeiro distinga condensação de uma infiltração; depois escolha a intervenção com base na causa observada.",
    date: "2026-12-01",
    bodyMarkdown: `## Porque aparecem gotas numa cobertura isolada

O ar contém vapor de água. Quando encontra uma superfície suficientemente fria, esse vapor pode transformar-se em água líquida. A temperatura a que isso acontece depende da quantidade de humidade presente: um espaço muito húmido pode apresentar condensação em superfícies que pareceriam aceitáveis num ambiente mais seco.

O painel sandwich introduz isolamento entre as faces metálicas, mas a cobertura também tem parafusos, apoios, juntas, remates e encontros com paredes. Uma zona com isolamento interrompido ou passagem de ar húmido pode comportar-se de maneira diferente do centro do painel. Por isso, aumentar apenas a espessura das peças não resolve todos os casos.

## Condensação ou infiltração: o primeiro diagnóstico

Registe quando aparece a água e onde começa. A ocorrência depois de chuva, junto de uma fixação ou de um encontro, pode apontar para infiltração. Gotas dispersas em manhãs frias, mesmo sem chuva, podem indicar condensação. Estes sinais orientam a observação, mas não substituem a inspeção: ambos os fenómenos podem coexistir.

Fotografe as marcas a partir de uma posição segura e anote as condições exteriores, a utilização do edifício e se houve lavagem, aquecimento ou abertura de portas. A água pode deslocar-se antes de pingar, pelo que o ponto da gota nem sempre coincide com o defeito. Não aplique selante sobre toda a junta antes de perceber o percurso.

| Observação | O que convém investigar |
| --- | --- |
| Água após chuva com vento | Remates, juntas, fixações e direção de entrada |
| Gotas em dias frios sem chuva | Humidade interior e temperatura das superfícies |
| Marca localizada num apoio | Continuidade térmica e passagem de ar |
| Humidade após lavagens | Extração, secagem e condições de utilização |

## Humidade produzida no interior

Veículos molhados, pessoas, animais, lavagem de equipamentos e processos industriais introduzem humidade. Num armazém pouco ventilado, essa água permanece no ar e pode condensar quando a temperatura baixa. Fechar entradas de ar para conservar calor pode agravar o problema se não existir uma renovação adequada ao uso.

Uma avaliação útil relaciona temperatura e humidade relativa durante vários períodos, em vez de depender de uma leitura isolada. A localização do sensor também importa: uma medição junto de uma porta aberta não representa necessariamente a zona onde aparecem as gotas. Em atividades com produção elevada de vapor, a ventilação deve ser dimensionada para o processo.

## Juntas e encontros que merecem atenção

Verifique a continuidade das juntas previstas pelo sistema, os encontros entre cobertura e fachada e os remates junto de paredes. Uma montagem que deixa circular ar interior húmido até uma chapa fria pode criar um problema localizado. A reparação deve respeitar as camadas e a drenagem do detalhe original.

O [guia de vedação das juntas](/pt/guias/vedar-juntas-painel-sandwich) explica como preparar essa consulta. Não feche aberturas de drenagem nem introduza produtos incompatíveis com o revestimento. Uma solução desenhada para uma chapa simples também não deve ser aplicada automaticamente a um painel isolado.

## Medidas corretivas conforme a causa

Se existir entrada de chuva, corrija o detalhe responsável: junta, remate, fixação ou escoamento. Se a causa for humidade interior excessiva, estude a origem do vapor, a renovação de ar e a extração localizada. Se existir uma ponte térmica, a solução pode exigir rever o encontro, mantendo a estanquidade e a continuidade do isolamento.

Um feltro que retém temporariamente gotas não elimina a produção de vapor nem equivale ao isolamento do painel. Também não se deve instalar uma camada interior sem avaliar a possibilidade de aprisionar humidade. A escolha depende do conjunto construtivo e das condições reais de serviço.

## Preparar uma consulta para Portugal

Envie fotografias, localização, uso do edifício, horários de ocorrência, referência do painel e croqui dos encontros. Indique se o problema existe desde a montagem ou surgiu depois de uma alteração, como fechar um alpendre ou introduzir um processo de lavagem. Essa diferença ajuda a comparar o comportamento anterior com o atual.

Consulte os [produtos de cobertura](/pt/produtos) e, se precisar de fornecimento, peça uma proposta em [contacto](/pt/contacto). A Panelex fornece a partir de Puebla de la Calzada, Badajoz. A disponibilidade e as condições de qualquer montagem em Portugal são confirmadas para a obra concreta; a compra do painel não inclui automaticamente esse serviço.`,
    faqs: [
      { question: "Um painel mais espesso acaba com a condensação?", answer: "Pode melhorar o comportamento térmico, mas não resolve sozinho humidade elevada, passagem de ar nas juntas ou pontes térmicas nos encontros." },
      { question: "As gotas provam que a cobertura tem uma fuga?", answer: "Não. Registe se aparecem com chuva ou também em períodos secos e frios; a inspeção deve distinguir infiltração de condensação." },
      { question: "Posso tapar as entradas de ar?", answer: "Não o faça como correção automática. A redução da renovação pode aumentar a humidade; a ventilação deve corresponder à utilização do espaço." },
    ],
  },
  {
    slug: "inclinacao-minima-cobertura-painel-sandwich",
    sourceSlug: "pendiente-minima-cubierta-panel",
    title: "Inclinação da cobertura em painel sandwich: como verificar",
    description: "Aprenda a calcular a inclinação em percentagem e a verificar a pendente de uma cobertura de painel sandwich com juntas, remates e escoamento.",
    excerpt: "A inclinação mínima depende do sistema e da configuração da cobertura. Um exemplo de cálculo ajuda a comunicar medidas sem confundir graus com percentagem.",
    quickAnswer: "Não existe uma inclinação mínima universal para todos os painéis sandwich. Consulte a documentação do modelo e as condições de aplicação: comprimento do pano, juntas transversais, aberturas e exposição. A pendente em percentagem calcula-se dividindo o desnível pelo desenvolvimento horizontal e multiplicando por cem.",
    date: "2026-12-01",
    bodyMarkdown: `## A pendente pertence ao sistema completo

Quando se pergunta qual é a inclinação mínima de uma cobertura, falta quase sempre identificar o painel. O perfil exterior, as juntas, os acessórios e os detalhes dos encontros condicionam o percurso da água. Uma indicação de outro fabricante, ou de outro modelo da mesma marca, não demonstra a adequação da solução escolhida.

Peça o documento que identifica a referência exata e a configuração admitida. Uma cobertura com peças contínuas pode ter condições diferentes de outra com sobreposições transversais. Também devem ser considerados claraboias, atravessamentos e pontos onde o escoamento encontra obstáculos. A inclinação não deve ser escolhida apenas pela aparência exterior.

## Percentagem e graus são medidas diferentes

A pendente em percentagem é a relação entre o desnível vertical e a distância horizontal. Por exemplo, um desnível de 0,40 m ao longo de 5,00 m horizontais corresponde a 8%. Este resultado descreve a geometria do exemplo; não é uma recomendação de inclinação para qualquer painel.

Uma inclinação de 8% não significa 8 graus. Se o desenho usa graus e o fornecedor pede percentagem, converta as unidades ou envie as duas dimensões de origem. Use sempre a mesma unidade no numerador e no denominador: dividir centímetros por metros sem conversão produz um valor errado.

| Informação | Exemplo geométrico |
| --- | --- |
| Desenvolvimento horizontal | 5,00 m |
| Desnível entre apoios extremos | 0,40 m |
| Cálculo | 0,40 ÷ 5,00 × 100 |
| Pendente obtida | 8%, sem validar o sistema |

## Medir a estrutura existente

Numa reabilitação, confirme as cotas e a direção de escoamento com um levantamento seguro. Fotografias de uma fachada não permitem medir com rigor a pendente. Uma estrutura antiga pode ainda apresentar deformações ou diferenças locais que não aparecem no desenho original, criando zonas menos inclinadas do que o valor médio sugere.

Registe as linhas de apoio, a cumeeira, os beirados e os encontros com edifícios vizinhos. O [guia para medir a cobertura](/pt/guias/medir-cobertura-painel-sandwich) ajuda a organizar esses dados. Não suba a uma cobertura desconhecida para obter uma medida: utilize plantas verificadas ou uma equipa com meios de acesso e proteção adequados.

## Comprimento dos painéis e juntas transversais

Uma peça contínua reduz o número de encontros ao longo da água, mas a dimensão fabricável e a logística devem ser confirmadas. Comprimentos maiores podem exigir outros meios de transporte, descarga e elevação. Dividir uma peça apenas para facilitar o transporte altera o detalhe da cobertura e deve ser revisto antes da encomenda.

Quando existe junta transversal, é necessário confirmar o apoio, o recorte, a sobreposição e a vedação indicados pelo sistema. Não basta acrescentar alguns centímetros à lista de corte. A junta deve aparecer no desenho, e as condições de aplicação têm de ser compatíveis com a pendente disponível.

## Escoamento, caleiras e remates

A água precisa de sair do painel e chegar a um sistema de recolha ou descarga adequado. Uma caleira obstruída, uma saída insuficiente ou um remate que cria uma barragem pode originar problemas mesmo quando a pendente do pano está correta. A drenagem deve ser estudada para a área de contribuição e as condições da obra.

Preveja também a ligação ao beirado e aos encontros com paredes. Não improvise o comprimento dos balanços nem use selante para compensar uma geometria inadequada. Os [remates de cobertura](/pt/guias/remates-cobertura-painel-sandwich) devem ser definidos em conjunto com o painel e com a solução de escoamento.

## O que enviar para obter uma resposta útil

Inclua uma planta, um corte com cotas, comprimento dos panos, localização e referência pretendida. Assinale juntas, aberturas e obstáculos. A pergunta passa assim de um número genérico para uma verificação concreta: este sistema pode ser aplicado nesta geometria e com estes detalhes?

Pode consultar o [catálogo em português](/pt/produtos) e pedir uma proposta de fornecimento em [contacto](/pt/contacto). A análise comercial não substitui a definição técnica da cobertura. Para Portugal, transporte, descarga e eventual montagem devem ficar expressamente identificados no orçamento antes de confirmar as medidas de fabrico.`,
    faqs: [
      { question: "Existe uma percentagem mínima para qualquer painel?", answer: "Não. A referência, as juntas e os detalhes da cobertura determinam as condições de aplicação que devem ser confirmadas na documentação do sistema." },
      { question: "Como calculo a pendente em percentagem?", answer: "Divida o desnível vertical pela distância horizontal, usando a mesma unidade, e multiplique por cem. Esse cálculo descreve a geometria, sem validar o produto." },
      { question: "Posso corrigir uma cobertura pouco inclinada com mais selante?", answer: "O selante não substitui uma geometria compatível com o sistema. É necessário rever a solução e a drenagem com o responsável técnico." },
    ],
  },
  {
    slug: "calcular-quantidade-paineis-cobertura",
    sourceSlug: "como-calcular-paneles-cubierta",
    title: "Quantos painéis sandwich precisa a cobertura?",
    description: "Calcule a quantidade de painéis sandwich por pano com largura útil, comprimento inclinado e plano de corte. Exemplo para preparar um orçamento em Portugal.",
    excerpt: "Dividir a área do telhado pela área de um painel não chega. Conte as peças pela largura útil e prepare o comprimento de cada pano com os respetivos encontros.",
    quickAnswer: "Num pano retangular simples, divida a largura a cobrir pela largura útil do painel e arredonde o número de peças para cima. Defina depois o comprimento de cada peça pela medida inclinada e pelos detalhes previstos. Coberturas com recortes, juntas ou vários panos exigem um plano de corte individualizado.",
    date: "2026-12-01",
    bodyMarkdown: `## Começar pelos panos da cobertura

Uma encomenda precisa de uma lista de peças, não apenas de uma área total. Divida a cobertura em panos e atribua uma identificação a cada um. Num telhado de duas águas, os comprimentos podem parecer iguais, mas convém confirmar os dois lados: encontros, beirados e construções existentes podem introduzir diferenças.

Desenhe a direção em que a água corre e a orientação dos painéis. Cada pano deve incluir largura, comprimento inclinado e posição de aberturas. Se a forma for triangular ou trapezoidal, as peças podem ter comprimentos distintos. A divisão da área total por uma área média esconde esses cortes e pode resultar em material insuficiente.

## Largura útil e largura total

A largura útil é a cobertura efetiva depois do encaixe lateral previsto. A largura total inclui partes que participam na junta e não deve ser usada automaticamente para contar as peças. Confirme a medida na ficha do modelo que será fornecido, pois o aspeto semelhante de dois perfis não garante dimensões iguais.

O [guia de medidas e comprimentos](/pt/guias/medidas-comprimentos-painel-sandwich) explica esta diferença. Antes de encomendar, confronte a referência indicada no orçamento com a largura usada no cálculo. Trocar de modelo depois de fechar o plano de corte pode alterar a quantidade de painéis e os remates de bordo.

## Exemplo de contagem num pano retangular

Imagine uma largura a cobrir de 8,30 m e um modelo hipotético com 1,00 m de largura útil. O cálculo dá 8,30 peças e a contagem inicial é de nove. A última faixa terá de ser resolvida no plano de montagem, respeitando o encaixe, o apoio e o remate; não se presume que o corte sobrante possa ser usado noutro ponto.

Se o comprimento aprovado de cada peça fosse 4,80 m, nove peças desse comprimento corresponderiam a 43,20 m² de largura útil encomendada nesse exemplo. Isso não significa que a área geométrica do pano seja igual: a peça de bordo explica parte da diferença. A área faturada e os critérios de medição devem ficar claros na proposta.

| Passo | Cálculo ilustrativo |
| --- | --- |
| Contar pela largura útil | 8,30 ÷ 1,00 = 8,30 |
| Arredondar a contagem | 9 peças |
| Comprimento assumido no exemplo | 4,80 m por peça |
| Área útil nominal encomendada | 9 × 1,00 × 4,80 = 43,20 m² |

## Definir os comprimentos sem duplicar margens

O comprimento inclinado não é a projeção horizontal no chão. Acrescentos de beirado, recortes e sobreposições devem resultar do detalhe aprovado, em vez de um acréscimo genérico aplicado a todas as peças. Se uma medida já inclui determinado balanço, não o some novamente ao preparar a encomenda.

Quando há duas peças ao longo da água, identifique a junta transversal e a parte consumida pela sobreposição. Esse detalhe deve ser compatível com o modelo, a pendente e os apoios. A opção por uma peça contínua também precisa de confirmação de fabrico, transporte e manuseamento.

## Aberturas, cortes e aproveitamento

Uma claraboia ou chaminé não representa simplesmente uma área que se subtrai ao pedido. Pode exigir peças completas, cortes, estrutura de contorno e remates específicos. No desenho, marque a posição da abertura em relação às juntas e aos apoios para que o conjunto seja estudado antes de produzir.

O aproveitamento de sobras depende da geometria e da orientação do encaixe. Uma peça cortada num lado não serve necessariamente no lado oposto. Em vez de acrescentar uma percentagem fixa a qualquer obra, identifique onde há risco de desperdício e que peças de reserva fazem sentido para aquele plano.

## Fechar o pedido completo

Prepare uma tabela com identificação do pano, referência, quantidade e comprimento de cada grupo. Liste separadamente cumeeiras, remates laterais, peças de encontro e fixações. A quantidade de parafusos depende da solução de união e das ações previstas, não apenas dos metros quadrados.

Envie o desenho através de [contacto](/pt/contacto) e indique a localidade portuguesa, código postal e condições de descarga. Compare o [preço do fornecimento](/pt/guias/preco-painel-sandwich-m2) pelo conjunto de material e logística. As medidas finais para fabrico devem ser confirmadas por quem assume a preparação da obra.`,
    faqs: [
      { question: "Posso calcular só pela área total do telhado?", answer: "Serve como estimativa inicial, mas a encomenda deve ser conferida por peças, largura útil, comprimentos, cortes e encontros de cada pano." },
      { question: "Devo descontar a área de uma claraboia?", answer: "Não automaticamente. A abertura pode exigir peças completas e um recorte com reforços e remates próprios; deve aparecer no plano de corte." },
      { question: "Há uma percentagem fixa de desperdício?", answer: "Não existe um valor adequado a todas as obras. A margem depende da forma dos panos, dos cortes e das possibilidades reais de aproveitamento." },
    ],
  },
  {
    slug: "medir-cobertura-painel-sandwich",
    sourceSlug: "como-medir-tu-cubierta-para-pedir-panel",
    title: "Como medir uma cobertura para encomendar painel sandwich",
    description: "Prepare um croqui de cobertura com panos, medidas inclinadas, apoios e aberturas. Saiba que dados enviar antes de encomendar painel sandwich a medida.",
    excerpt: "Um desenho simples e bem identificado evita confundir medidas de planta com comprimentos reais. Organize a informação antes de pedir o corte a medida.",
    quickAnswer: "Meça cada pano separadamente e identifique largura, comprimento inclinado, desnível, apoios, encontros e aberturas. Use plantas verificadas ou um levantamento com acesso seguro. Antes de fabricar, confirme se as medidas incluem beirados, sobreposições e recortes, e envie um croqui com unidades e orientação do escoamento.",
    date: "2026-12-01",
    bodyMarkdown: `## Medir com segurança e uma finalidade definida

O objetivo do levantamento é produzir informação suficiente para preparar o fornecimento. Não é necessário caminhar sobre uma cobertura desconhecida para começar uma consulta. Utilize plantas fiáveis, medições acessíveis a partir do solo ou um levantamento por profissionais com os meios adequados. Fotografias ajudam a interpretar o desenho, mas não substituem cotas verificadas.

Se existir uma cobertura antiga, registe o que está realmente construído. Alterações posteriores, apoios deslocados e paredes fora de esquadria podem tornar o projeto original incompleto. Assinale no croqui as medidas confirmadas e as que ainda são aproximadas, para que uma estimativa não acabe transformada numa ordem de fabrico.

## Identificar cada pano e a direção da água

Desenhe a cobertura em planta e atribua letras aos panos. Marque cumeeiras, beirados, encontros com paredes e direção de escoamento. Use a mesma identificação nas fotografias e na lista de medidas. Esta organização é especialmente útil quando existem anexos construídos em fases diferentes.

Numa cobertura de duas águas, não copie automaticamente as cotas de um lado para o outro. Meça ou confirme ambos. Num pano irregular, acrescente diagonais e as cotas necessárias para definir a forma; uma única largura e um único comprimento podem não revelar que os bordos não são paralelos.

## Comprimento inclinado e projeção horizontal

A distância vista na planta é uma projeção. O painel acompanha o pano inclinado e, por isso, o seu comprimento geométrico pode ser superior. Num exemplo com 4,00 m de desenvolvimento horizontal e 0,60 m de desnível, a diagonal geométrica é aproximadamente 4,045 m. Ainda falta resolver os detalhes de topo e de beirado.

Esse exemplo apenas ilustra a diferença entre as duas medidas. Não acrescente um balanço padrão à diagonal sem verificar o sistema e os apoios. Para comunicar a inclinação, envie desnível e desenvolvimento horizontal ou consulte o [guia da pendente](/pt/guias/inclinacao-minima-cobertura-painel-sandwich).

## Apoios e obstáculos devem entrar no desenho

Marque as linhas de apoio e as distâncias entre elas, distinguindo medidas entre eixos e vãos livres. Registe o material e a largura disponível para apoiar e fixar o painel. O levantamento comercial não dimensiona a estrutura, mas estes dados permitem identificar o que terá de ser verificado antes da escolha definitiva.

Assinale chaminés, claraboias, condutas, mudanças de nível e equipamentos existentes. Indique a posição em relação a bordos e apoios, não apenas as dimensões da abertura. Uma fotografia de pormenor com referência no croqui é mais útil do que várias imagens sem localização.

| Elemento | Informação a registar |
| --- | --- |
| Pano | Identificação, largura e comprimento inclinado |
| Apoios | Material, linhas, distâncias e largura de contacto |
| Encontros | Parede, cumeeira, beirado e mudança de nível |
| Aberturas | Posição, dimensões e utilização |
| Acesso | Portão, manobra, descarga e elevação |

## Evitar erros de unidade e de interpretação

Escolha uma unidade para o desenho e escreva-a na legenda. Se as medidas principais estão em metros e um remate está cotado em milímetros, identifique a exceção. Uma lista como «seis painéis de quatro» é ambígua: falta a unidade, a referência e a indicação de qual é a dimensão.

Confirme também se as cotas se referem à estrutura, ao bordo acabado ou à peça a fabricar. Não deduza o comprimento de um painel novo pela peça antiga sem rever o detalhe de montagem. A substituição pode usar outro perfil, outro encaixe ou uma solução de encontro diferente.

## Da medição ao plano de encomenda

Depois do levantamento, prepare uma lista de peças com quantidades e comprimentos. O [guia de cálculo de painéis](/pt/guias/calcular-quantidade-paineis-cobertura) mostra como aplicar a largura útil à contagem. Guarde uma versão datada do desenho aprovado e confirme por escrito qualquer alteração antes do fabrico.

Para fornecimento em Portugal, indique localidade, código postal e limitações de acesso. Pode enviar os dados em [contacto](/pt/contacto) e consultar as [referências disponíveis](/pt/produtos). Transporte, descarga e eventual montagem devem ficar esclarecidos na proposta. Uma encomenda de corte a medida deve avançar com as dimensões finais confirmadas pela pessoa responsável pela obra.`,
    faqs: [
      { question: "Uma fotografia chega para pedir o corte?", answer: "Ajuda a interpretar a cobertura, mas o fabrico precisa de medidas verificadas e de um plano de peças. Assinale sempre as cotas ainda aproximadas." },
      { question: "Meço o chão ou o telhado?", answer: "A planta fornece a projeção horizontal. O comprimento do painel deve considerar o pano inclinado e os detalhes aprovados nos extremos." },
      { question: "É preciso subir ao telhado?", answer: "Não deve aceder a uma cobertura desconhecida sem avaliação e proteção. Use plantas verificadas ou um levantamento realizado por uma equipa preparada." },
    ],
  },
  {
    slug: "remates-cobertura-painel-sandwich",
    sourceSlug: "remates-panel-sandwich",
    title: "Remates para painel sandwich: cumeeiras, bordos e encontros",
    description: "Identifique os remates de uma cobertura em painel sandwich: cumeeira, laterais, encontros com paredes e beirados. Prepare medidas e orçamento completos.",
    excerpt: "Os painéis cobrem os panos; os remates resolvem as transições. Identifique cada peça no desenho para evitar encomendas incompletas e encontros improvisados.",
    quickAnswer: "Os remates devem corresponder ao perfil do painel e à geometria da cobertura. Cumeeiras, laterais, encontros com paredes e beirados têm funções diferentes. A lista de encomenda deve identificar localização, secção, desenvolvimento, acabamento, comprimento e detalhes de sobreposição e vedação previstos no sistema.",
    date: "2026-12-01",
    bodyMarkdown: `## O que os remates resolvem

Uma cobertura tem transições entre planos, materiais e orientações. Os remates ajudam a conduzir a água e a proteger bordos e encontros, completando a solução dos painéis. Não são apenas um acabamento visual acrescentado no fim: a sua geometria deve ser coordenada com os apoios, as juntas e o escoamento.

Pedir todas as peças como «remate de telhado» deixa demasiadas decisões para a obra. Identifique no desenho onde cada uma será instalada e o que deve ligar. Uma peça adequada ao topo de uma fachada pode não servir num encontro de cobertura sujeito a chuva e vento.

## Cumeeira e fecho do topo

A cumeeira encontra-se na zona alta onde se encontram os panos ou onde o sistema termina. A peça exterior deve acompanhar a geometria e as condições de montagem previstas. O conjunto pode incluir elementos de fecho ou vedação compatíveis com o perfil; não se deve presumir que a chapa visível constitui sozinha todo o detalhe.

No catálogo existem [acessórios Fertelha](/pt/produtos/acc-cumbrera-fertelha). A compatibilidade deve ser confirmada com a referência encomendada. Uma peça destinada ao perfil de imitação de telha não deve ser escolhida apenas por ter uma cor semelhante à de outro painel.

## Remates laterais e bordos cortados

No bordo lateral, é necessário resolver a extremidade do painel e a ligação ao elemento adjacente. Um corte longitudinal pode alterar o encaixe disponível e a posição da chapa em relação ao apoio. O desenho deve prever como fica protegido o bordo e como se organiza a fixação.

Se a fachada estiver fora de esquadria, uma peça standard pode não cobrir a irregularidade de forma aceitável. Em vez de compensar tudo com selante, confirme as dimensões reais e a secção do remate. Guarde um pequeno desenho com as abas e os ângulos identificados, usando unidades claras.

## Encontros com paredes e mudanças de nível

Um encontro com parede precisa de encaminhar a água e acomodar a ligação entre materiais. A altura do encontro, a fixação e a vedação pertencem ao detalhe do sistema e da obra. Encostar uma chapa à parede e aplicar um cordão superficial não demonstra uma solução duradoura.

Marque também rincões, larós e mudanças de nível quando existirem. Estas zonas podem concentrar água e exigir peças próprias. As condições de escoamento não devem ser extrapoladas a partir de um pano simples. O [guia de inclinação](/pt/guias/inclinacao-minima-cobertura-painel-sandwich) ajuda a preparar essa verificação.

## Beirados, caleiras e descarga da água

No beirado, o painel deve terminar de forma compatível com a recolha ou descarga prevista. Confirme o detalhe de saída da água e a proteção da extremidade. O comprimento do balanço não deve ser escolhido pela dimensão de uma peça de remate que já existe em armazém.

Uma caleira integra o sistema de drenagem e precisa de dimensionamento e manutenção próprios. Folhas, resíduos de obra ou saídas obstruídas podem provocar retorno da água. A encomenda deve distinguir claramente remates fornecidos, caleiras eventualmente incluídas e trabalhos que pertencem a outra parte da obra.

| Peça | Dados para a consulta |
| --- | --- |
| Cumeeira | Perfil, ângulo, comprimento e fechos previstos |
| Lateral | Secção, altura, apoio e bordo do painel |
| Encontro com parede | Corte do detalhe e materiais adjacentes |
| Beirado | Terminação do painel e sistema de recolha |
| Peça especial | Desenho cotado, acabamento e quantidade |

## Quantidades e comprimentos úteis

Some os comprimentos de cada encontro, mas considere que as uniões entre remates podem consumir parte da peça. O desenvolvimento da chapa dobrada e o comprimento ao longo da cobertura são dimensões diferentes. Identifique as duas quando pede uma peça especial para evitar uma encomenda impossível de interpretar.

Confirme as fixações e os produtos de vedação compatíveis. O [guia de parafusos](/pt/guias/parafusos-painel-sandwich) explica por que o suporte e as condições de exposição também contam. Não misture acessórios de outro sistema sem verificar a compatibilidade das dimensões e dos materiais.

## Orçamentar a cobertura completa

Envie um croqui com cada remate numerado e uma lista com quantidade, secção, acabamento e cor. Acrescente fotografias dos encontros existentes quando se trata de reabilitação. Assim, o orçamento permite comparar o fornecimento completo e identificar o que falta definir antes de fabricar.

Peça a proposta em [contacto](/pt/contacto), indicando o destino em Portugal. A disponibilidade de peças especiais, transporte e eventuais serviços deve ser confirmada para a encomenda. Os [produtos do catálogo](/pt/produtos) são o ponto de partida, mas o remate final deve corresponder ao painel efetivamente escolhido e ao detalhe aprovado.`,
    faqs: [
      { question: "Qualquer cumeeira serve em qualquer painel?", answer: "Não. Verifique perfil, geometria, fechos, fixações e compatibilidade com o painel. Uma cor semelhante não garante que as peças encaixem." },
      { question: "Como peço um remate especial?", answer: "Envie um desenho da secção com abas e ângulos, comprimento, acabamento, cor e quantidade, identificando o local de aplicação." },
      { question: "O orçamento por m² inclui todos os remates?", answer: "Só se a proposta os discriminar. Peça a lista de acessórios, fixações e serviços para comparar o custo completo." },
    ],
  },
  {
    slug: "manutencao-cobertura-painel-sandwich",
    sourceSlug: "mantenimiento-cubierta-panel-sandwich",
    title: "Manutenção da cobertura em painel sandwich: o que verificar",
    description: "Organize a inspeção e manutenção de uma cobertura de painel sandwich: drenagem, revestimento, juntas, fixações e registo de anomalias com acesso seguro.",
    excerpt: "Uma cobertura precisa de acompanhamento. Drenagem, revestimento e encontros devem integrar um plano de inspeção adaptado ao ambiente e à utilização.",
    quickAnswer: "Siga o plano de manutenção do fabricante e ajuste a inspeção às condições de exposição. Verifique drenagem, danos no revestimento, juntas, remates e fixações por meios seguros. Registe alterações e intervenções; não use produtos abrasivos ou químicos sem confirmar a compatibilidade com a face do painel.",
    date: "2026-12-01",
    bodyMarkdown: `## Manutenção começa com a documentação

Guarde as referências dos painéis, os acabamentos, as instruções de montagem e as condições de garantia. A frequência de inspeção e os produtos de limpeza adequados podem variar com o revestimento e com o ambiente. Uma cobertura próxima de fontes de poeira ou de uma atmosfera mais agressiva pode exigir cuidados diferentes de um edifício protegido.

Prepare uma ficha simples com datas, fotografias e intervenções. Registar o estado inicial ajuda a distinguir um dano recente de uma marca antiga. Inclua também alterações posteriores: instalação de equipamentos, abertura de atravessamentos ou mudanças na utilização do espaço podem afetar o comportamento da cobertura.

## Inspecionar sem presumir que o painel é transitável

A inspeção deve ser planeada com meios de acesso e proteção adequados. A aparência robusta de uma chapa não demonstra que o conjunto suporta circulação em qualquer ponto. Claraboias e outros elementos translúcidos merecem atenção específica; podem não ser adequados ao apoio de uma pessoa.

Comece por observações acessíveis a partir do solo e do interior. Marcas de água, manchas novas ou peças deslocadas ajudam a orientar a inspeção profissional. Não transforme uma tarefa de limpeza numa subida improvisada ao telhado. O percurso de manutenção e a capacidade dos elementos devem ser conhecidos antes de aceder.

## Drenagem e resíduos acumulados

Folhas, embalagens, ninhos e resíduos de obra podem dificultar a passagem da água. Verifique caleiras, saídas e zonas de encontro onde há acumulação. Uma saída parcialmente obstruída pode passar despercebida em chuva fraca e criar problemas quando aumenta o caudal, pelo que a observação deve considerar o conjunto do escoamento.

Depois de trabalhos de corte ou furação, a equipa deve retirar aparas metálicas pelos meios adequados ao revestimento. Partículas deixadas na superfície podem originar manchas. Se já existem pontos de oxidação, determine se pertencem a resíduos ou a um dano da própria chapa antes de escolher uma intervenção.

## Revestimento, juntas e fixações

Procure riscos, amolgadelas, corrosão localizada e alterações junto de bordos ou encontros. A reparação depende da profundidade e da extensão do dano: um retoque superficial não equivale à substituição de uma peça com deformação ou perda de desempenho. Peça orientação para o revestimento e para a referência concreta.

Nas juntas e fixações, observe alterações de posição, anilhas degradadas ou vedantes com aspeto anormal. Não reapertar todos os parafusos por rotina: um aperto excessivo pode danificar a vedação ou a chapa. A correção deve seguir as instruções da união e considerar o estado do suporte.

| Área | Registo útil |
| --- | --- |
| Drenagem | Obstruções, saídas e marcas de transbordo |
| Superfície | Localização e extensão de riscos ou manchas |
| Juntas e remates | Deslocações, aberturas ou vedantes alterados |
| Interior | Data e posição de humidade ou gotas |
| Trabalhos recentes | Equipamentos, cortes e acessos realizados |

## Limpeza compatível com o acabamento

Consulte as instruções do revestimento antes de escolher detergente, equipamento ou pressão de lavagem. Um produto eficaz noutro material pode afetar o lacado ou os vedantes. Evite ensaiar produtos agressivos numa grande superfície sem uma indicação de compatibilidade e um procedimento aprovado.

Planeie a limpeza para não dirigir água para juntas e aberturas de forma inadequada. A superfície deve ser tratada com meios que não a risquem. A manutenção dos [remates de cobertura](/pt/guias/remates-cobertura-painel-sandwich) faz parte do mesmo trabalho, porque a água percorre esses encontros antes de sair do edifício.

## Quando pedir avaliação antes de reparar

Depois de um impacto, de uma tempestade ou de uma alteração estrutural, não se limite a verificar se ainda há goteiras. Pode existir um dano na fixação ou no apoio sem entrada imediata de água. Da mesma forma, manchas interiores podem resultar de [condensação](/pt/guias/condensacao-painel-sandwich) e precisar de uma avaliação diferente.

Para consultar a Panelex, envie referência, fotografias e descrição da ocorrência através de [contacto](/pt/contacto). Se for necessário material de substituição, confirme medidas, encaixe e acabamento. O fornecimento para Portugal e a eventual intervenção em obra são condições distintas a identificar na proposta.`,
    faqs: [
      { question: "Uma cobertura de painel dispensa manutenção?", answer: "Não. Deve existir acompanhamento da drenagem, das superfícies e dos encontros, segundo o fabricante e as condições de exposição." },
      { question: "Posso usar qualquer detergente?", answer: "Não. Confirme a compatibilidade com o revestimento, os vedantes e os restantes materiais antes de limpar." },
      { question: "Devo reapertar todos os parafusos?", answer: "Não por rotina. O estado e o aperto das fixações devem ser avaliados segundo a união; o excesso de aperto pode causar danos." },
    ],
  },
  {
    slug: "transporte-descarga-painel-sandwich-portugal",
    sourceSlug: "transporte-y-descarga-de-panel-sandwich",
    title: "Transporte e descarga de painel sandwich em Portugal",
    description: "Prepare a entrega de painel sandwich em Portugal com acessos, comprimentos, peso dos volumes e meios de descarga definidos antes de confirmar a encomenda.",
    excerpt: "Um camião chegar à morada não significa que consiga descarregar. Confirme acessos, equipamento e armazenamento antes de fechar as medidas do painel.",
    quickAnswer: "O transporte deve ser planeado pelas dimensões dos volumes, destino, acessos e meios de descarga. Confirme por escrito quem fornece o equipamento e quem assume cada operação. Antes de encomendar peças compridas, verifique se podem chegar, ser descarregadas e movimentadas na obra com o procedimento adequado ao produto.",
    date: "2026-12-01",
    bodyMarkdown: `## Planeamento antes de fechar os comprimentos

Uma peça contínua pode simplificar a cobertura, mas também altera a logística. O comprimento do painel condiciona o veículo, os volumes, a manobra e o equipamento de elevação. A decisão deve combinar o plano de montagem com a entrega, para não descobrir à chegada que o material não pode entrar ou ser movimentado no local.

A Panelex fornece a partir de Puebla de la Calzada, em Badajoz. O destino em Portugal deve ser identificado com localidade, código postal e ponto de entrega. Não existe um prazo ou preço de transporte válido para qualquer pedido: quantidade, dimensões, percurso e condições de acesso pertencem à proposta concreta.

## Confirmar o percurso final e os acessos

Observe os últimos acessos à obra, incluindo portões, curvas, inclinações, obstáculos aéreos e espaço de manobra. Uma estrada acessível a uma carrinha pode não permitir a entrada do veículo necessário. Em centros urbanos, condomínios ou instalações em funcionamento, confirme ainda horários e regras de receção.

Envie fotografias dos pontos críticos e explique as limitações sem assumir que o motorista consegue resolver qualquer situação. Se a entrega tiver de ocorrer num ponto alternativo, defina o transporte interno e os responsáveis. A mudança do ponto de descarga pode afetar tanto o custo como o risco de danos.

## Escolher os meios de descarga

O equipamento depende do peso, comprimento e configuração dos volumes, além do procedimento do fabricante. Uma capacidade nominal de empilhador não demonstra, por si só, que a máquina pode descarregar aquele pacote naquela posição. Alcance, apoios e acessórios de elevação também condicionam a operação.

Peça os dados dos volumes antes da entrega e confirme quem organiza o equipamento e os operadores. A descarga não deve ser improvisada com pessoas a suportar uma peça longa sem um plano adequado. Se o fornecedor inclui algum meio de descarga, a proposta deve explicar o que está abrangido e em que condições.

| Antes da entrega | O que confirmar |
| --- | --- |
| Material | Referência, quantidades e comprimentos |
| Volumes | Dimensões e peso comunicado para manuseamento |
| Acesso | Veículo, manobra, portões e obstáculos |
| Descarga | Equipamento, operador e responsável |
| Receção | Pessoa presente, horário e local de armazenamento |

## Receber e verificar o material

Compare a entrega com a documentação e examine as condições visíveis das embalagens e das peças acessíveis. Fotografe danos ou divergências e registe-os na documentação de receção, seguindo o procedimento acordado. Não monte uma peça danificada sem obter indicação sobre a sua aceitação ou substituição.

Mantenha a identificação dos volumes para relacionar cada grupo com o plano de corte. Separar as peças de forma desorganizada pode atrasar a montagem ou provocar trocas de comprimento. Os acessórios também devem ser conferidos: faltar um remate ou uma fixação pode interromper a obra tanto como faltar um painel.

## Armazenamento entre a entrega e a montagem

Prepare uma área estável, protegida de impactos e compatível com os apoios de armazenamento indicados. A embalagem de transporte não deve ser interpretada como autorização para manter o material ao tempo indefinidamente. Confirme proteção contra água, ventilação e prazos de remoção da película aplicáveis ao produto.

Não coloque volumes sobre uma cobertura existente sem uma verificação específica da estrutura e do plano de trabalho. O peso concentrado de um pacote representa uma situação diferente do peso dos painéis distribuídos depois de montados. A organização da receção deve evitar movimentações desnecessárias e acesso de pessoas à zona de elevação.

## Comparar o custo total da entrega

Um preço baixo de material pode ser acompanhado de custos de transporte, equipamento e movimentação interna que não aparecem na primeira comparação. Peça uma proposta discriminada e confirme o que acontece se a descarga não puder ser realizada nas condições comunicadas. Agrupar material pode ajudar, mas a vantagem depende da logística real.

Consulte os [comprimentos e medidas](/pt/guias/medidas-comprimentos-painel-sandwich) e envie os dados em [contacto](/pt/contacto). Indique também se pretende avaliar montagem: esse serviço não deve ser presumido no fornecimento. A confirmação escrita dos acessos e das responsabilidades permite preparar a entrega com informação comum a todas as partes.`,
    faqs: [
      { question: "O transporte inclui grua ou empilhador?", answer: "Só se estiver expressamente previsto na proposta. Confirme o equipamento, o operador e as condições de descarga antes de aceitar a entrega." },
      { question: "Posso encomendar qualquer comprimento?", answer: "É necessário confirmar fabrico, transporte, descarga e manuseamento. Um comprimento tecnicamente possível pode não ser adequado aos acessos da obra." },
      { question: "Posso deixar os volumes sobre a cobertura?", answer: "Apenas com verificação da estrutura e do plano de trabalho. Um pacote cria uma carga concentrada diferente da cobertura já montada." },
    ],
  },
  {
    slug: "cortar-painel-sandwich-em-obra",
    sourceSlug: "como-cortar-panel-sandwich-en-obra",
    title: "Cortar painel sandwich em obra: preparação e cuidados",
    description: "Saiba o que confirmar antes de cortar painel sandwich: plano de peças, ferramentas compatíveis, proteção do revestimento, recolha de aparas e tratamento do bordo.",
    excerpt: "O corte deve preservar a chapa, o núcleo e o detalhe de encontro. Reduzir recortes improvisados começa por um plano de peças confirmado antes do fabrico.",
    quickAnswer: "Sempre que possível, prepare as medidas antes do fabrico. Se for necessário cortar em obra, siga o procedimento do fabricante, com ferramenta adequada, peça apoiada e equipa preparada. Proteja o revestimento, recolha as aparas e execute o remate previsto; um corte não pode comprometer apoios, juntas ou a estrutura do painel.",
    date: "2026-12-01",
    bodyMarkdown: `## Antes de cortar, confirmar se o corte está previsto

Um painel pode precisar de adaptação num bordo, numa abertura ou num encontro irregular. O primeiro passo é verificar se o recorte consta do desenho e se mantém as condições de apoio e fixação. Uma abertura feita depois da montagem pode afetar o comportamento do conjunto e exigir uma solução específica.

O corte em obra não deve servir para corrigir sistematicamente um levantamento incompleto. O [guia de medição](/pt/guias/medir-cobertura-painel-sandwich) ajuda a organizar as cotas e os obstáculos. Quando há dúvidas, suspenda a preparação daquela peça e confirme a medida antes de retirar material que depois não pode ser reposto.

## Escolher a ferramenta pelo produto

O procedimento depende das chapas, do núcleo e do revestimento. Peça indicação do equipamento e do método compatíveis com a referência fornecida. Ferramentas que produzem calor, faíscas ou aparas agressivas podem afetar o acabamento e os materiais próximos; não escolha apenas pela rapidez do corte.

As instruções de outro fabricante servem para perceber que existem procedimentos específicos, mas não autorizam automaticamente a mesma operação noutro painel. A equipa deve conhecer a ferramenta, os equipamentos de proteção e a forma de controlar as duas faces e o núcleo. A peça precisa de apoio adequado ao longo da operação.

## Organizar uma zona de trabalho estável

Prepare uma superfície de apoio que não risque a chapa e que permita manter a peça estável. Defina como serão sustentadas as partes resultantes do corte, evitando queda, flexão ou arranque do bordo no final. Retire objetos que possam marcar o revestimento por baixo do painel.

Uma peça comprida pode movimentar-se com o vento. A operação deve ser organizada por pessoas e meios adequados, numa zona isolada do trânsito da obra. Não faça cortes apoiando uma peça de forma improvisada junto de um bordo de cobertura. Trabalhos em altura precisam de um plano de acesso e proteção próprio.

## Marcação e verificação das dimensões

Confirme o sentido de montagem e o lado do encaixe antes de marcar. Num corte longitudinal, a parte removida pode conter a geometria necessária à junta seguinte. Num corte oblíquo, a peça deve continuar a corresponder ao pano e à posição prevista no plano de montagem.

Identifique a referência e a posição da peça e verifique a medida por uma segunda leitura. Marque com um meio que não prejudique o acabamento. Se o desenho inclui um balanço, uma sobreposição ou uma folga do sistema, confirme se essa dimensão já está incluída para não a somar ou retirar duas vezes.

| Verificação | Pergunta antes do corte |
| --- | --- |
| Peça | É a referência e o comprimento previstos? |
| Orientação | Qual é o lado do encaixe e o sentido de montagem? |
| Apoio | As duas partes ficam sustentadas durante a operação? |
| Ferramenta | O método é compatível com o produto? |
| Acabamento | Como serão limpos e protegidos os bordos? |

## Limpeza das aparas e proteção dos bordos

Recolha os resíduos sem os arrastar sobre a superfície. Aparas metálicas podem riscar ou manchar o revestimento se ficarem expostas à humidade. Inspecione as duas faces e a zona de trabalho, incluindo painéis adjacentes, em vez de limpar apenas a linha de corte visível.

O bordo resultante deve integrar o detalhe de fecho e proteção previsto. Não assuma que um cordão de selante aplicado sobre o núcleo exposto constitui um remate completo. Consulte o [guia de remates](/pt/guias/remates-cobertura-painel-sandwich) para preparar a identificação das peças que completam a cobertura.

## Aberturas para equipamentos e claraboias

Uma passagem de conduta, uma chaminé ou uma claraboia deve ser coordenada com os apoios e a drenagem. O recorte não define sozinho a solução: faltam o contorno, a fixação, os remates e a compatibilidade dos materiais. Se a abertura muda de posição, o detalhe deve ser revisto antes da intervenção.

Para consultar o fornecimento a medida, envie desenho, quantidades, referência e destino em Portugal através de [contacto](/pt/contacto). A possibilidade de preparar determinadas peças em fábrica deve ser confirmada na proposta. A eventual montagem e os trabalhos de corte em obra são serviços a esclarecer separadamente do material.`,
    faqs: [
      { question: "Posso usar a ferramenta que já tenho?", answer: "Confirme primeiro o método admitido para as chapas, núcleo e revestimento. A rapidez da ferramenta não demonstra compatibilidade com o painel." },
      { question: "Um recorte para claraboia dispensa reforço?", answer: "Não se pode presumir. A abertura deve ser coordenada com apoios, fixações e o detalhe do sistema, incluindo eventuais elementos de contorno." },
      { question: "O bordo cortado pode ficar exposto?", answer: "Deve ser resolvido segundo o detalhe de proteção e fecho do sistema. Uma aplicação genérica de selante não substitui essa definição." },
    ],
  },
  {
    slug: "painel-sandwich-garagem",
    sourceSlug: "panel-sandwich-para-garaje",
    title: "Painel sandwich para garagem: escolher e preparar a cobertura",
    description: "Prepare uma cobertura de garagem em painel sandwich: utilização, isolamento, ventilação, estrutura, acabamento e dados para pedir fornecimento em Portugal.",
    excerpt: "Uma garagem aberta e um espaço fechado para oficina pedem avaliações diferentes. Defina o uso antes de comparar espessuras, acabamentos e orçamento.",
    quickAnswer: "Escolha o painel de garagem pelo uso do espaço e pela solução completa de cobertura. Espessura, chapas, apoios, vento, pendente e ventilação devem ser avaliados em conjunto. O acabamento pode integrar a garagem na casa, mas não substitui a verificação estrutural nem garante sozinho conforto ou ausência de condensação.",
    date: "2026-12-01",
    bodyMarkdown: `## Garagem aberta, fechada ou também oficina

Antes de escolher o painel, descreva o espaço que pretende obter. Uma cobertura aberta para estacionar protege da chuva e do sol, mas continua exposta ao ar exterior. Uma garagem fechada, utilizada diariamente como oficina, pode ter necessidades diferentes de conforto, renovação de ar e iluminação.

Registe também o que vai guardar e as atividades previstas. Lavagem de veículos, armazenamento de materiais sensíveis ou utilização de ferramentas podem alterar as necessidades do edifício. A escolha não deve partir de uma espessura considerada habitual sem compreender primeiro o funcionamento do espaço.

## Isolamento e temperatura interior

O painel isolado reduz a transmissão de calor pela cobertura em comparação com uma chapa sem isolamento de configuração semelhante. O resultado no interior depende ainda de paredes, portas, orientação, entradas de ar e ocupação. Numa garagem aberta, a temperatura do ar continua muito ligada às condições exteriores.

Para um espaço fechado e climatizado, compare o desempenho térmico declarado do modelo e as restantes partes da envolvente. Não é possível prometer uma temperatura interior nem uma poupança fixa apenas com base no núcleo. O [guia sobre calor no verão](/pt/guias/painel-sandwich-calor-verao) explica os fatores que convém considerar.

## Ventilação e humidade dos veículos

Um veículo molhado introduz água no interior; paredes e pavimentos também podem contribuir para a humidade. Se a renovação de ar for insuficiente, podem aparecer gotas em zonas frias ou encontros. O isolamento da cobertura não elimina automaticamente esta possibilidade, sobretudo quando o espaço passa de aberto a fechado.

Observe as entradas e saídas de ar e defina a ventilação para a utilização prevista. Outros riscos associados ao uso da garagem devem ser tratados no projeto próprio. Se já existem gotas, consulte o [guia de condensação](/pt/guias/condensacao-painel-sandwich) antes de aplicar selante numa junta que pode não ser a origem do problema.

## Verificar a estrutura e a exposição ao vento

Postes, vigas, madres e ligações precisam de ser compatíveis com o conjunto. Uma cobertura pequena ou leve não dispensa a avaliação das ações, incluindo a sucção do vento. Nas estruturas abertas, a configuração de exposição deve ser considerada pelo responsável técnico, sem copiar uma distribuição de fixações de outro edifício.

Se aproveitar apoios existentes, registe materiais, estado e distâncias. A [distância entre madres](/pt/guias/distancia-madres-painel-sandwich) depende do painel e do esquema estrutural. O facto de o painel caber fisicamente entre dois apoios não demonstra que a solução tem capacidade adequada.

## Acabamento exterior e integração na casa

Um painel de cobertura perfilado e uma solução de imitação de telha têm linguagens visuais diferentes. A gama [Fertelha terracota](/pt/produtos/fertelha-terracota) pode ser um ponto de partida para estudar a integração, mas a referência, as dimensões e os acessórios devem ser confirmados com o conjunto da obra.

Considere a vista desde a rua e desde os edifícios vizinhos, os bordos visíveis e os encontros com a fachada. Se existem exigências urbanísticas ou condicionantes locais, confirme-as com o município e com o responsável pelo projeto. A escolha de um acabamento não equivale à aprovação da intervenção.

| Decisão | Dados que ajudam a escolher |
| --- | --- |
| Utilização | Aberta, fechada, climatizada ou oficina |
| Estrutura | Apoios, materiais, estado e ligações |
| Cobertura | Panos, pendente, remates e drenagem |
| Acabamento | Referência, cor e integração no edifício |
| Fornecimento | Quantidades, acesso e descarga |

## Medir e comparar o orçamento completo

Prepare um croqui com cada pano, medidas inclinadas, apoios e encontros. Inclua caleiras e remates quando fizerem parte da solução pretendida. Compare propostas com painel, fixações, acessórios, transporte e serviços discriminados; o preço por metro quadrado do material não representa todo o custo da garagem.

Envie os dados através de [contacto](/pt/contacto), indicando localidade e código postal em Portugal. A Panelex fornece a partir da fábrica em Badajoz; transporte, descarga e disponibilidade de montagem são confirmados caso a caso. Não encomende as medidas definitivas antes de coordenar o painel com a estrutura e os detalhes aprovados.`,
    faqs: [
      { question: "Que espessura deve ter o painel da garagem?", answer: "Depende do uso, desempenho térmico pretendido e configuração do produto. A verificação dos apoios e das cargas é distinta da escolha de isolamento." },
      { question: "O painel evita todas as gotas no interior?", answer: "Não. Humidade, ventilação e encontros também influenciam a condensação, especialmente numa garagem fechada com veículos molhados." },
      { question: "Uma garagem pequena dispensa verificação do vento?", answer: "Não. A estrutura, as fixações e a exposição devem ser avaliadas para a obra, mesmo numa cobertura pequena ou aberta." },
    ],
  },
  {
    slug: "distancia-madres-painel-sandwich",
    sourceSlug: "distancia-entre-correas-panel-sandwich",
    title: "Distância entre madres para painel sandwich: o que verificar",
    description: "Saiba que dados usar para verificar a distância entre apoios de painel sandwich: referência, chapas, vãos, cargas, fixações e largura de apoio no projeto.",
    excerpt: "A espessura do isolamento não define sozinha a distância entre apoios. A tabela deve corresponder ao painel, às cargas e ao esquema da obra.",
    quickAnswer: "A distância entre madres deve ser verificada com a documentação do painel concreto e as ações definidas para a obra. Núcleo, chapas, perfil, número de vãos, largura dos apoios e fixações influenciam a solução. Não use uma distância universal nem transfira a tabela de outro produto para a sua cobertura.",
    date: "2026-12-01",
    bodyMarkdown: `## O que medir entre os apoios

Comece por desenhar cada linha de apoio e registar as distâncias. Distância entre eixos e vão livre são medidas diferentes; a definição usada na tabela do fabricante deve corresponder à informação do levantamento. Acrescente a largura de contacto disponível para o painel e identifique o material do apoio.

Assinale também os balanços e os pontos onde termina cada peça. Um painel contínuo sobre vários apoios não representa necessariamente a mesma situação de duas peças que terminam numa linha intermédia. Se as distâncias não são iguais, registe cada tramo em vez de apresentar apenas uma média.

## Porque não existe uma distância universal

O comportamento do painel resulta da combinação de faces, núcleo e geometria. Duas referências com a mesma espessura total podem ter chapas, perfis ou condições de aplicação diferentes. Aumentar a espessura do isolamento não é uma forma universal de resolver um vão maior.

Uma tabela de fachada não deve ser usada automaticamente para uma cobertura, nem uma tabela de outra marca demonstra a capacidade do produto comprado. Peça a documentação da referência exata e mantenha as notas e condições de utilização, porque uma imagem de uma única linha pode omitir limitações importantes.

## Ações de projeto e unidades

O responsável técnico deve definir as ações e combinações aplicáveis à obra, incluindo os efeitos de vento, neve e utilização quando relevantes. A localização, a altitude, a geometria e a exposição do edifício fazem parte dessa avaliação. Uma recomendação genérica para todo o Alentejo ou para toda a área de Lisboa não substitui esses dados.

Ao comparar valores, confirme unidades e o significado das cargas indicadas. Pressão, sucção, resistência e deformação podem aparecer em verificações distintas. Não compare apenas dois números que parecem semelhantes sem perceber se descrevem o mesmo critério e a mesma configuração de ensaio ou cálculo.

| Documento ou dado | O que deve coincidir |
| --- | --- |
| Referência | Núcleo, espessura, perfil e ambas as chapas |
| Esquema | Número de vãos, continuidade e comprimentos |
| Apoio | Largura, material e condições da tabela |
| Ações | Pressão, sucção e outras cargas previstas |
| Critério | Resistência, deformação e unidades |
| União | Fixação ao suporte e respetiva disposição |

## Fixações e estrutura também condicionam

Uma verificação favorável do painel entre apoios não demonstra que a ligação ao suporte está resolvida. A sucção do vento pode solicitar as fixações de modo diferente do peso próprio. Bordos, esquinas e outras zonas devem ser tratados conforme o projeto, sem distribuir um número médio de parafusos por toda a cobertura.

As madres, vigas e ligações entre elementos também precisam de verificação. Se o painel admite determinada configuração, isso não confirma automaticamente a capacidade da estrutura existente. Consulte o [guia de fixações](/pt/guias/parafusos-painel-sandwich) para identificar os dados que devem acompanhar a escolha comercial.

## Quando os apoios existentes não são adequados

Pode ser necessário estudar outro painel, alterar a distribuição dos apoios ou reforçar a estrutura. Compare as alternativas pelo custo completo, incluindo ligações e trabalhos auxiliares. A escolha deve resultar de uma verificação coordenada, antes de encomendar comprimentos ou modificar elementos existentes.

Exemplo de consulta útil: croqui de uma cobertura com três distâncias diferentes, material das madres, fotografias acessíveis, localização e referência pretendida. A resposta deve indicar a configuração a que se aplica. Um número isolado de metros, sem cargas nem identificação do painel, é informação insuficiente para executar.

## Alterações posteriores e consulta à Panelex

Painéis solares, equipamentos e novos percursos de manutenção podem introduzir solicitações que não existiam na solução inicial. Antes de os acrescentar, reveja a estrutura e as uniões. A aprovação do fornecimento original não deve ser interpretada como capacidade disponível para qualquer equipamento futuro.

Para pedir material, envie os dados de apoio, as medidas dos panos e os requisitos definidos pelo técnico em [contacto](/pt/contacto). O [catálogo em português](/pt/produtos) permite identificar referências a consultar. O fornecimento para Portugal é preparado com as condições da encomenda; a seleção comercial do painel e a justificação estrutural devem ficar coordenadas antes do fabrico.`,
    faqs: [
      { question: "Posso escolher a distância só pela espessura?", answer: "Não. É necessário identificar o painel completo, o esquema de apoios, as ações e as fixações, usando a documentação aplicável." },
      { question: "Uma tabela de outra marca serve como referência de capacidade?", answer: "Não para validar o produto da obra. Pode ilustrar a forma de leitura, mas os valores pertencem à referência e às condições declaradas pelo respetivo fabricante." },
      { question: "O painel suportar o vão significa que a estrutura está verificada?", answer: "Não. Correias, vigas, ligações e fixações precisam das suas próprias verificações para as ações previstas." },
    ],
  },
];
