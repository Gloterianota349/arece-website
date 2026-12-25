# Plano de acabamento profissional de UI/UX da Arecê

## Objetivo e resposta à revisão

O refinamento anterior já está presente no código: textura discreta, molduras do produto, duas divisórias orgânicas, grade assimétrica de diferenciais, anéis nas fotos da equipe, entradas repetidas e progresso de leitura.

Isso não significa que todas as técnicas possíveis devam ser adicionadas. O objetivo desta etapa é aplicar as que melhoram orientação, leitura, acessibilidade e consistência, sem transformar a Arecê em uma página carregada de efeitos. Manter a direção de refinamento equilibrado escolhida por Guilherme.

## 1. Verificação visual e funcional antes dos ajustes

- Registrar a aparência atual no navegador, incluindo a tela de 906 × 746 px usada na prévia.
- Medir contraste de textos e controles sobre seus fundos reais, inclusive transparências e degradês; corrigir apenas os pares que não atingirem os critérios definidos abaixo.
- Verificar largura do cabeçalho próximo da transição para a versão de computador, menus em telas baixas, quebras dos títulos e composição dos quatro integrantes.
- Confirmar a disponibilidade dos dois arquivos externos TAN. A pendência registrada é de links indisponíveis; não trocar as fontes da marca nem buscar cópias sem licença.
- Registrar uma referência de carregamento em condições reproduzíveis. Não apresentar ganho de velocidade ou conversão sem medição.

## 2. Navegação mais clara e previsível

### Orientação durante a leitura
- Destacar no menu a seção atualmente em leitura, com indicação visual que não dependa apenas de cor e informação acessível equivalente.
- Incluir “Dúvidas” no menu principal apontando para a seção já existente do assistente; preservar os demais links e destinos externos.
- Ajustar a densidade e o ponto de mudança do cabeçalho conforme a largura realmente necessária aos links e botões, sem comprimir os textos.
- Manter a linha de progresso existente, sem criar um segundo indicador.

### Menu em celular e tablet
- Preservar o formato de links empilhados e compactos escolhido anteriormente.
- Ampliar a área clicável, sem transformar os links em grandes botões coloridos.
- Limitar a altura ao espaço visível e permitir rolagem interna quando necessário, para que todos os destinos continuem acessíveis em telas baixas.
- Fechar com Escape e devolver o foco ao botão de abertura; manter o fechamento ao escolher um link.
- Evitar que links de uma versão escondida do menu permaneçam no percurso do teclado após mudança de largura.
- Não transformar o menu em janela modal sem necessidade.

### Acesso direto ao conteúdo
- Adicionar “Pular para o conteúdo”, visível ao receber foco por teclado.
- Fazer os destinos internos respeitarem a altura real do cabeçalho, inclusive abertura direta por uma âncora.
- Usar rolagem suave somente sem preferência de redução de movimento, sem controlar ou prender a rolagem do visitante.

## 3. Legibilidade e consistência editorial

- Criar uma escala coerente de títulos, textos de apoio, rótulos e espaços; aplicar às seções institucionais sem redesenhar o assistente.
- Ajustar largura de leitura e entrelinhas de parágrafos longos, preservando integralmente o conteúdo.
- Balancear títulos e evitar palavras isoladas, cortes ou tamanhos desproporcionais em telas intermediárias.
- Harmonizar bordas, sombras e dimensões dos blocos de ícones; manter o destaque de “Por que escolher Arecê?” e a composição assimétrica dos diferenciais.
- Refinar a apresentação da equipe para quatro integrantes equilibrados: preferir duas colunas no tablet e quatro no computador quando houver largura confortável; manter uma coluna no celular e centralização em todos os casos.
- Corrigir a hierarquia semântica de títulos institucionais sem acrescentar títulos visíveis ou alterar textos: missão e visão precedem atualmente o título de valores, e os títulos do rodapé usam nível quatro.
- Preservar a paleta principal. Quando necessário, criar variações semânticas mais escuras para texto sobre superfícies claras ou escolher texto escuro sobre laranja, sem recolorir a marca inteira.

## 4. Interações e acessibilidade

- Diferenciar controles clicáveis de cartões apenas informativos: suavizar ou retirar elevação que sugira clique em cartões sem ação, preservando as entradas de rolagem.
- Padronizar estados de foco, passagem do mouse e pressionamento nos controles institucionais, sem efeitos de escala exagerados.
- Verificar contraste mínimo de 4,5:1 para texto comum, 3:1 para texto grande e 3:1 para indicadores essenciais de controles e foco.
- Garantir áreas de toque confortáveis, com objetivo de 44 × 44 px nos controles principais e separação adequada entre links compactos.
- Marcar ícones e halos decorativos como decorativos, preservando nomes acessíveis dos controles e sem alterar os símbolos de e-mail e Instagram.
- Manter toda informação acessível ao teclado, sem depender de passagem do mouse.

### Movimento robusto
- Preservar entradas repetidas toda vez que imagens e cartões saírem e voltarem à tela.
- Corrigir a resposta à mudança da preferência de movimento durante a visita: o código atual desconecta o observador quando a redução é ativada, sem retomar a observação ao desativá-la.
- Aplicar redução de movimento também às animações iniciais e às interações dos botões; hoje a regra específica cobre os elementos de entrada por rolagem.
- Garantir que foco, carregamento direto em uma seção e alternativas sem suporte não deixem conteúdo invisível.
- Manter os halos suaves existentes, sem novos efeitos contínuos ou animações sobre textos.

## 5. Estabilidade de imagens e fontes

- Declarar dimensões ou proporções reais das imagens para reservar espaço e reduzir deslocamentos durante o carregamento.
- Usar carregamento adiado apenas em imagens fora da primeira tela e decodificação apropriada; não atrasar a logo inicial.
- Verificar tamanho e formato dos arquivos antes de propor otimização; conservar nitidez de rostos, rótulos e embalagem.
- Manter alternativas tipográficas estáveis e configurar exibição de fontes sem bloquear a leitura.
- Restaurar TAN Pearl e TAN Mon Cheri somente com arquivos licenciados ou endereços válidos fornecidos pela marca. Essa pendência não impede os demais ajustes.

## Preservações obrigatórias

- Conteúdo publicado, fotos, integrantes, cargos, descrições e ordem das seções.
- Os três botões iniciais, Arecê for Kids no meio e em degradê da marca, investidores e lista de espera sem novo preenchimento de destaque.
- Kids por último no cabeçalho; “Conhecer o Produto” menor, sem fundo e afastado abaixo dos três botões.
- Assistente exatamente como está: aparência própria, textos, sugestões, respostas, privacidade, envio e nova conversa. Só acrescentar o acesso no menu e preservar sua visibilidade e foco.
- Símbolos e destinos dos contatos, com e-mail e Instagram legíveis.
- Sem alterações na Lovable Cloud, no modelo de IA, em autenticação ou em regras comerciais.

## Critérios de conclusão

- Conferir 360, 390, 768, 906, 1024, 1280 e 1440 px de largura, incluindo telas baixas e ampliação de texto.
- Nenhum corte de conteúdo, sobreposição do cabeçalho ou rolagem horizontal indevida.
- Menu utilizável por toque e teclado, com Escape, foco previsível e todos os links alcançáveis.
- Destaque da seção correto ao rolar, clicar, carregar uma âncora e voltar à página pelo navegador.
- Contrastes medidos e corrigidos; registrar exceções que dependam de conteúdo preservado, sem declarar conformidade completa sem auditoria correspondente.
- Três ciclos de entrada e saída de imagens e cartões no computador e celular; ativar e desativar a redução de movimento durante a mesma visita.
- Verificar composição da equipe, carregamento de imagens e contatos em todas as telas relevantes.
- Confirmar envio e nova conversa do assistente sem alteração de sua lógica.
- Executar verificações do projeto e testes existentes; adicionar testes pequenos para os comportamentos novos de navegação e preferência de movimento.
- Comparar carregamento em condições iguais e não prometer melhoria de desempenho ou conversão sem evidência.

## Detalhes técnicos

- Manter React, Vite, Tailwind CSS v3, fontes e tokens semânticos existentes.
- Concentrar mudanças visuais reutilizáveis em `src/index.css` e ajustes de composição nos componentes institucionais.
- Implementar indicação de seção com observação dos elementos e limpeza dos eventos, sem ouvinte pesado por cartão e sem alterar o histórico a cada movimento de rolagem.
- Preservar `useReadingProgress`; ajustar `useScrollReveal` para gerenciar mudança de preferência nas duas direções.
- Usar identificadores estáveis, nomes acessíveis e `aria-current` adequado nos links de navegação.
- Reservar proporções com base nas imagens reais, não em dimensões presumidas.
- Manter `QuestionsSection` e as funções da IA sem mudanças; estilos institucionais não devem sobrescrever seus controles.

## Fora do escopo

Mais curvas, texturas, carrosséis, vídeos de fundo, animações 3D, efeitos de cursor, janelas promocionais e novos botões flutuantes. Não acrescentar depoimentos, certificações, estatísticas, resultados científicos ou instruções de uso não fornecidos. Não refazer a identidade visual nem comprar fontes sem autorização.

## Ordem de implementação

1. Verificar a página atual e medir os problemas de leitura, navegação e carregamento.
2. Refinar menu, indicação de seção, âncoras e acesso por teclado.
3. Ajustar tipografia, contraste, espaçamentos e equipe.
4. Harmonizar interações e redução de movimento.
5. Estabilizar imagens e tratar fontes disponíveis.
6. Executar os critérios de conclusão e registrar a pendência das fontes, se permanecer.
