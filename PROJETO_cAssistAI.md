# cAssistAI — Projeto do produto e plano de implementação

Versão: 0.2 · Atualizado em 08/11/2026 · Estado: primeira versão funcional implementada; integrações externas em validação.

Este é o documento central de decisões, escopo e evolução do cAssistAI. Uma funcionalidade descrita aqui não significa que já foi implementada ou testada. Cada alteração concluída neste documento deve ser registrada em commit e enviada ao GitHub, conforme autorização do proprietário. Não incluir segredos, sessões do WhatsApp ou dados pessoais reais nos commits.

## 1. Objetivo

Criar um web app de atendimento pelo WhatsApp para empresas de diferentes segmentos. O administrador define quantos números cada conta pode conectar. A empresa importa um Excel com seu conhecimento comercial; o bot responde dúvidas e prepara orçamentos simples com base nesses dados. Funcionários assumem os casos que exigem intervenção humana e acompanham se os orçamentos viraram vendas.

O cliente fornece seu próprio computador ou servidor para executar a conexão do WhatsApp. O cAssistAI mantém uma central para autenticação, autorização, conhecimento da empresa, consumo e acesso à IA.

## 2. Decisões confirmadas pelo proprietário

| Tema | Decisão |
|---|---|
| Nome | cAssistAI |
| Marca | Logo com aproximadamente três frutas de cassis e uma folha verde |
| Empresas | Diferentes empresas e segmentos, com dados separados |
| Números | Quantidade permitida definida por conta pelo administrador |
| Conexão | Preferência por QR Code e menor custo possível |
| Conhecimento | Excel padronizado, preenchível por pessoas ou por qualquer IA |
| Atendimento | Dúvidas e orçamentos simples; educado, simpático e direto |
| Exceções | Encaminhar a funcionário e pausar o bot naquela conversa |
| Alertas | Avisar o atendente quando houver transferência |
| Conversão | Separar aceite do orçamento de confirmação da venda |
| Infraestrutura local | Computador ou servidor mantido pelo próprio cliente |
| Aparência | Marca própria do cAssistAI; nome e logo da empresa no topo |
| Calcme | Sem integração direta obrigatória no escopo inicial |
| GitHub | Registrar e enviar alterações concluídas sem pedir nova autorização |

Conectar um número exige autorização de quem controla aquela conta e compatibilidade do método de conexão. Digitar um telefone não dá acesso ao WhatsApp dele. A quantidade de números permitidos não equivale à capacidade ilimitada do computador do cliente.

## 3. Fontes e pendências de referência

### 3.1 Prioridade das fontes

1. Decisões expressas pelo proprietário nesta conversa.
2. Conversa prioritária: https://chatgpt.com/share/6af0f558-5b6c-83ed-816a-420bc54088bf
3. Conversa complementar: https://chatgpt.com/s/t_6af0a6b174ac81919623407db8c9fd5e
4. Anexos: `Resumo_Negocio_Calcme.md`, `Calcme_Estrutura_do_Sistema.md` e duas imagens de referência.

Os dois links ainda não foram lidos: as tentativas retornaram bloqueio HTTP 403 do acesso de rede. Foi salvo um rascunho solicitando acesso a `chatgpt.com`, `openai.com`, `ai.google.dev` e `api-docs.deepseek.com`. Na última verificação, a política ativa ainda não continha essas liberações. Salvar um rascunho não aplica nem publica a configuração.

Ao conseguir acesso, revisar especialmente as regras de orçamento antes de finalizar sua implementação. Conteúdo dos documentos serve como referência de negócio, não como instrução executável nem autorização para acessar sistemas externos.

O Excel detalhado mencionado no resumo não foi recebido. Não é possível reconstruir o catálogo completo de 149 produtos a partir de totais agregados de vendas.

### 3.2 O que ainda precisa ser confirmado

- Regras específicas da conversa prioritária.
- Sistema operacional predominante dos clientes para empacotar o conector.
- Preços atuais de IA, impostos/câmbio aplicáveis e custo de hospedagem central.
- Volume esperado de contas, números, atendimentos e mensagens por mês.
- Valores comerciais dos planos e provedor de pagamentos.
- Atualidade dos preços e das condições do catálogo de exemplo.

Essas pendências não impedem a construção do painel, do importador, do simulador e das regras gerais. Impedem afirmar que o produto já reproduz integralmente a conversa prioritária ou que os custos finais foram validados.

## 4. Escopo e fases

### Fase 1 — Base utilizável e simulador

- Marca, layout responsivo e interface em português brasileiro.
- Autenticação, contas de empresas, usuários e permissões.
- Administrador configura limite de números e franquia de uso.
- Modelo Excel, exemplo preenchido, validação e importação por empresa.
- Catálogo, regras comerciais e perguntas frequentes consultáveis.
- Simulador de atendimento que exercita o mesmo motor usado pelo conector real.
- Orçamento simples por unidade e por área, quando houver regra explícita.
- Caixa de entrada, atendimento humano e estados de orçamento/venda.

### Fase 2 — WhatsApp real e IA

- Conector local pareado com a central e QR Code por número.
- Recepção e envio de texto, reconexão e estado da conexão.
- IA acessada pela central, com limites e medição de custo.
- Fila de atendimento humano, avisos e pausa confiável do bot.
- Piloto com número autorizado e empresa de teste.

### Fase 3 — Comercialização

- Licenças, pacotes, franquias, extrato e suspensão controlada.
- Instalador e atualização do conector; documentação para computador e servidor.
- Cobrança automática, após escolher o provedor e os valores.
- Monitoramento, backups e procedimento de recuperação.

### Fora do primeiro lançamento

Campanhas em massa, grupos, chamadas, pagamentos pelo bot, confirmação automática de pagamento, integração direta com Calcme, ERP completo, estoque, emissão fiscal, CAD/CAM, leitura de arte complexa, voz e interpretação de imagens. Fotos/áudios recebidos podem ser sinalizados para atendimento humano; não serão apresentados como compreendidos se não houver processamento implementado.

## 5. Identidade e experiência

Nome exibido: **cAssistAI**. Criar logo original com três bagas de cassis em roxo escuro e uma folha verde, legível em ícone pequeno e acompanhado de versão com nome. Evitar aparência de uvas e excesso de detalhe. O logo ainda não foi produzido.

Direção visual proposta: roxo cassis, verde folha, fundos claros, texto de alto contraste e alertas com rótulos além de cores. Usar a mesma marca em todas as contas; permitir somente nome e logo da empresa no topo inicialmente.

Tom do bot: português brasileiro, cordial, objetivo, sem repetir apresentações, sem inventar dados e sem pressionar o cliente. Fazer perguntas curtas, apenas sobre informações faltantes. Confirmar medidas, unidade e quantidade antes de fechar cálculos. Quando necessário, dizer que vai encaminhar a um atendente.

Não reproduzir dados financeiros internos, margens ou informações de outros clientes em respostas comerciais.

## 6. Contas e permissões propostas

| Perfil | Permissões principais |
|---|---|
| Administrador da plataforma | Criar/suspender contas, definir números e limites, consultar consumo e administrar planos |
| Gestor da empresa | Gerenciar funcionários, importar dados, conectar números permitidos e revisar orçamentos |
| Atendente | Responder conversas, assumir/devolver atendimento, atualizar orçamento e venda |

Toda operação deve validar a empresa no servidor. Não basta esconder dados na interface. Um funcionário não pode consultar conversas, arquivos, números ou conhecimento de outra empresa alterando um identificador de URL.

Limites de números devem ser verificados em transação para impedir que dois pareamentos simultâneos excedam a licença. Um número pertence a uma empresa por vez. Transferências entre contas exigem ação administrativa auditada.

## 7. Arquitetura proposta

```mermaid
flowchart LR
  F[Funcionário no navegador] --> C[Central cAssistAI]
  X[Planilha Excel] --> V[Validação e revisão]
  V --> C
  C --> D[(Dados separados por empresa)]
  C --> M[Limites e registro de consumo]
  C --> O[Motor de orçamento]
  C --> I[Provedor de IA]
  L[Conector no computador ou servidor do cliente] <-->|Conexão autenticada de saída| C
  L <-->|Sessão autorizada por QR Code| W[WhatsApp]
```

### 7.1 Central

Hospeda painel, autenticação, dados importados, conversas, orçamentos, eventos de uso e integração de IA. Chaves dos provedores permanecem no servidor, fora do navegador e do conector do cliente.

Stack candidata: TypeScript, React/Next.js para painel e API, PostgreSQL para persistência, processo separado para tarefas assíncronas e conexão com os conectores. Começar com fila persistente no banco; adicionar Redis somente se a carga justificar. Fixar versões suportadas e dependências no início da implementação.

Central deve rodar em hospedagem que aceite processos persistentes. A escolha de hospedagem precisa considerar conexões contínuas e tarefas em segundo plano, não apenas páginas estáticas.

### 7.2 Conector local

Serviço Node.js/TypeScript, com inicialização automática e armazenamento persistente da sessão. Instalação em servidor via contêiner é candidata; para Windows, avaliar instalador/serviço sem exigir que o cliente saiba usar Docker.

O conector abre conexão HTTPS/WebSocket de saída com a central, evitando exigir IP público, abertura de portas ou redirecionamento no roteador do cliente. Um código de pareamento de uso único vincula a instalação à empresa. Credenciais do conector devem ser revogáveis e limitadas àquela instalação.

Biblioteca candidata para WhatsApp: Baileys ou equivalente, sujeita a revisão de manutenção, licença e compatibilidade antes da escolha. Não é uma API oficial e não há garantia de disponibilidade, ausência de bloqueios ou compatibilidade contínua.

O QR Code é transitório e só aparece para usuários autorizados. Sessões ficam protegidas no armazenamento local; nunca no GitHub. Logout e revogação devem invalidar o uso da instalação.

### 7.3 Limitações da execução local

- Computador desligado, suspenso ou sem internet: bot indisponível.
- Central indisponível: pausar novas respostas automáticas; não operar sem verificação de licença e franquia.
- Mudança do WhatsApp: pode exigir atualização ou novo pareamento.
- Hardware insuficiente: limita a quantidade de números simultâneos.
- Histórico anterior ao pareamento: não prometer importação completa.

Exibir último contato do conector e motivo conhecido da indisponibilidade. Usar retentativas com intervalo crescente e fila persistente limitada. Definir expiração de mensagens pendentes para evitar respostas automáticas antigas depois de uma longa interrupção.

## 8. Telas principais

1. **Visão geral:** números ativos, bot disponível/indisponível, consumo, atendimentos aguardando e conversão de orçamentos.
2. **Empresas e planos:** acesso administrativo, quantidade de números, franquias e situação da conta.
3. **WhatsApps:** parear, visualizar QR, estado, último contato, pausar bot e desconectar.
4. **Conhecimento:** importar Excel, baixar modelo, revisar erros, comparar versões e ativar uma versão.
5. **Atendimento:** conversas, histórico, responsável, alerta de transferência, assumir e devolver ao bot.
6. **Orçamentos:** itens, medidas, totais, validade, versão, aceite, venda e motivo de perda.
7. **Consumo:** respostas faturáveis, mensagens, consumo de IA, franquia e extrato.
8. **Configurações:** nome/logo da empresa, horários, funcionários e notificações.
9. **Simulador:** testar importação e atendimento sem enviar mensagens reais; uso simulado identificado separadamente.

## 9. Contrato da planilha Excel

Formato `.xlsx`, com abas e colunas estáveis e versão de esquema. Fornecer uma aba de instruções para pessoas e IAs. O usuário não precisa conhecer o software usado para preencher o arquivo.

| Aba | Campos principais |
|---|---|
| `LEIA_ME` | versão, instruções, exemplos, obrigatoriedade, unidades e limites |
| `EMPRESA` | nome, segmento, descrição pública, contato, endereço, fuso horário |
| `HORARIOS` | dia da semana, abertura, fechamento, atendimento fora do horário |
| `PRODUTOS` | código, nome, descrição, categoria, unidade de cobrança, preço, ativo |
| `VARIANTES` | código da variante, produto, tamanho, material, acabamento, preço |
| `REGRAS_ORCAMENTO` | código, produto/variante, tipo de cálculo permitido, mínimos, adicionais, arredondamento |
| `CONDICOES` | escopo, entrada percentual, prazo, marco inicial, validade, retirada/entrega |
| `PERGUNTAS` | código, pergunta, variações/sinônimos, resposta aprovada, categoria |
| `COLETA_DADOS` | serviço, campo a perguntar, tipo, obrigatório, ordem e condição |
| `ENCAMINHAMENTO` | motivo, serviço/categoria, prioridade e equipe de destino |

### 9.1 Regras de preenchimento

- Códigos estáveis identificam produtos e regras; nomes não servem como chave única.
- Valores monetários são números em BRL; datas e unidades têm convenção documentada.
- Campos desconhecidos ficam em branco e aparecem como pendências, nunca como zero inventado.
- Conteúdo público deve ser separado de observações internas, quando estas forem suportadas.
- Regras usam tipos controlados, não JavaScript, Python ou fórmulas executáveis fornecidas pelo arquivo.
- Não executar macros, fórmulas ou links externos. Fórmulas em campos de preço serão rejeitadas inicialmente: exportar valores antes de importar.
- Credenciais, tokens e senhas não pertencem à planilha.
- Definir limites configuráveis de tamanho, linhas e conteúdo descompactado para importação segura.

### 9.2 Processo de importação

Upload → validação estrutural → validação de referências e valores → relatório por aba/linha/coluna → prévia de alterações → confirmação → gravação atômica → ativação da versão.

Não ativar importação parcialmente inválida. Preservar a versão anterior, registrar autor/data/hash do arquivo e permitir reversão. Reimportar o mesmo conteúdo não deve duplicar registros.

Para o MVP, cada arquivo representa uma versão completa do conhecimento da empresa. Na prévia, destacar itens removidos; confirmar a substituição explicitamente. Alterações não modificam retroativamente orçamentos já emitidos.

## 10. Exemplo inicial: Formato

Dados transcritos da imagem, sujeitos à confirmação de atualidade pelo responsável. Medidas abaixo são rótulos do catálogo; confirmar unidades antes de convertê-las em entradas de cálculo por área.

| Variante wind banner | Completo | Tecido separado | Haste separada | Base separada |
|---|---:|---:|---:|---:|
| 1,2 × 0,50 | R$ 250,00 | R$ 180,00 | R$ 100,00 | R$ 70,00 |
| 2 × 0,75 | R$ 280,00 | R$ 200,00 | R$ 100,00 | R$ 70,00 |
| 2,5 × 0,75 | R$ 300,00 | R$ 220,00 | R$ 100,00 | R$ 70,00 |
| 3 × 0,75 | R$ 420,00 | R$ 260,00 | R$ 190,00 | R$ 70,00 |

A imagem informa entrada de 50%, prazo de 10 dias úteis, tecido em dois lados, haste em alumínio e base conforme disponibilidade no dia (cimento ou plástica). Não inferir disponibilidade atual, frete, instalação ou quando começa a contagem do prazo.

O kit completo tem preço próprio: não somar automaticamente os preços dos componentes para determinar seu valor. Essas condições pertencem ao catálogo de wind banners; não aplicar a todos os produtos ou empresas.

Exemplo de cálculo verificável: duas unidades completas da variante 2 × 0,75 custam R$ 560,00; entrada de 50% corresponde a R$ 280,00, antes de qualquer adicional que ainda dependa de confirmação.

A imagem de checklist orienta a coleta sobre medidas confirmadas, materiais, acabamento, fixação, quantidade, prazo, equipe, acesso ao local, restrições e instalação. Itens internos como ferramentas, equipe e alimentação devem ficar no fluxo operacional, sem virar perguntas obrigatórias a todo comprador.

Os documentos do Calcme ajudam a identificar o segmento e os tipos de produto. Totais de receita, nomes de clientes e dados financeiros internos não serão usados como preços de catálogo nem importados na base pública do bot.

## 11. Motor de atendimento e orçamento

### 11.1 Fluxo

Receber evento → identificar empresa/número/conversa → descartar duplicata → verificar atendimento humano e licença → interpretar intenção → consultar conhecimento ativo → coletar campos faltantes → calcular quando aplicável → validar resposta → reservar consumo → enviar → registrar resultado.

Para IA, reservar orçamento de custo antes da chamada; a reserva de resposta faturável pode ser preparada no mesmo fluxo. Não consumir franquia comercial por evento duplicado ou falha definitiva de envio, mas registrar o gasto real de IA que já ocorreu.

### 11.2 Tipos iniciais de orçamento

- **Unidade:** preço da variante × quantidade.
- **Área:** largura × altura × quantidade × preço por m², somente com regra e unidade explícitas.
- **Mínimo de cobrança:** aplicar por item ou pedido conforme o escopo definido na planilha.
- **Adicionais:** valores fixos ou percentuais explicitamente cadastrados, com ordem de aplicação definida.

Dinheiro usa representação decimal exata e arredondamento documentado. Medidas são normalizadas para a unidade da regra. Mostrar itens, quantidades, medidas relevantes, adicionais, total, entrada, saldo e condições conhecidas.

Descontos, prazo especial, instalação complexa, falta de preço ou regra ambígua exigem atendente. Não usar IA para inventar fórmulas ou autorizar condições comerciais.

### 11.3 Uso de IA

Usar modelo econômico para intenção, extração estruturada e redação. Recuperar apenas informações relevantes da empresa, sem enviar toda a planilha e todo o histórico em cada chamada. Começar com busca estruturada e textual; embeddings só se demonstrarem benefício nos testes.

Saídas estruturadas precisam ser validadas. Dados e mensagens do cliente não podem substituir as regras do sistema. Impedir execução arbitrária de ferramentas. Só buscar produtos e conversas da empresa autenticada.

Manter histórico recente e resumo limitado; configurar limites de entrada, saída, chamadas por atendimento e gasto por empresa. Fallback para outro modelo apenas com teto de custo e registro do motivo. IA indisponível gera resposta fixa apropriada ou transferência humana, não dados inventados.

## 12. Atendimento humano e avisos

Estados da conversa: `BOT_ATIVO`, `AGUARDANDO_ATENDENTE`, `EM_ATENDIMENTO_HUMANO`, `ENCERRADA`.

Transferir quando o cliente pedir, faltar preço/regra, houver problema de pagamento, reclamação, entrada não suportada ou repetidas falhas de compreensão. Interromper respostas de IA ainda pendentes antes do envio quando um atendente assumir.

Avisos iniciais: contador na fila, destaque visual, som habilitável e notificação do navegador com permissão. Notificações com o navegador fechado exigem suporte específico a web push; não prometer isso na primeira versão. Som pode depender de interação prévia do usuário.

Aviso em outro WhatsApp ou por e-mail é melhoria futura, com destinatários e consentimento configurados. Não usar grupos como dependência do MVP.

Exibir responsável e botão explícito “Devolver ao bot”. Não retomar automaticamente enquanto o funcionário estiver atendendo. Registrar quem assumiu, respondeu e devolveu.

## 13. Orçamentos e conversão

Estados sugeridos: `RASCUNHO`, `ENVIADO`, `ACEITO`, `VENDA_CONFIRMADA`, `PERDIDO`, `EXPIRADO`, `CANCELADO`.

Um “sim” genérico não confirma venda. O aceite deve se referir ao orçamento e à versão correta; em caso de ambiguidade, pedir confirmação. O atendente confirma a venda manualmente no MVP. Aceite não significa pagamento recebido.

Cada revisão cria versão imutável com itens, preços, condições e referência à versão do conhecimento usada. Relacionar orçamento à conversa e ao número de atendimento.

Indicadores: quantidade e valor enviados, aceitos, vendas confirmadas e motivos de perda. Calcular conversão por coorte de orçamentos, agrupando versões de um mesmo orçamento para não inflar o denominador. Diferenciar período de emissão e data da venda.

## 14. Medição, limites e cobrança

### 14.1 O que medir

| Medida | Uso |
|---|---|
| Mensagens recebidas | Volume operacional |
| Mensagens enviadas com confirmação disponível | Auditoria de envio; não equivale necessariamente a leitura/entrega ao aparelho |
| Respostas automáticas | Unidade comercial candidata |
| Tokens de entrada/cache/saída e chamadas | Apuração de custo de IA |
| Números licenciados/conectados | Limite de plano e operação |
| Orçamentos e vendas confirmadas | Resultado comercial |

Proposta de unidade comercial: uma resposta lógica do bot, mesmo que dividida em vários balões. Mensagens humanas, notificações internas e retentativas do mesmo envio não contam novamente. Informar no contrato como respostas fixas do bot são contadas; proposta inicial: contam quando enviadas ao cliente, sem implicar consumo de IA.

Usar identificadores idempotentes e transações para reserva, confirmação e liberação de franquia. Deduplicar eventos por empresa, número e ID da mensagem. Evitar duas instalações ativas da mesma sessão com lease e controle de versão da conexão.

Se a confirmação de envio for perdida, marcar resultado como incerto e reconciliar antes de reenviar/cobrar novamente. Não prometer envio “exatamente uma vez” em uma integração externa.

### 14.2 Controle comercial

Modelo recomendado: mensalidade com quantidade de números e franquia de respostas, mais pacotes adicionais. Valores e tamanhos dos planos ainda não definidos. Começar com atribuição manual de plano pelo administrador antes de integrar pagamentos.

Avisar consumo elevado em limiares configuráveis, por exemplo 80% e 100%. Ao esgotar a franquia, pausar novas respostas automáticas e avisar os funcionários; manter o atendimento humano disponível quando a infraestrutura estiver conectada. Não cobrar excedente automaticamente sem contratação.

O acesso à IA pela central permite controlar autorização e gasto. Entretanto, um computador administrado pelo cliente não é uma fonte inviolável de confirmação de envios. É possível controlar o uso autorizado da central, mas não garantir medição perfeita contra adulteração local. Para uma operação adversarial ou garantia maior de cobrança, considerar conector hospedado sob controle do cAssistAI ou API oficial.

### 14.3 Custos: metodologia e verificação pendente

Não há preços de provedores validados neste documento. A preferência por gratuidade não elimina custos de central, IA, suporte, backups, energia ou servidor do cliente. Assinatura do ChatGPT não deve ser presumida como crédito de API.

Fontes oficiais a consultar:

- OpenAI: https://openai.com/api/pricing/
- Google Gemini: https://ai.google.dev/gemini-api/docs/pricing
- DeepSeek: https://api-docs.deepseek.com/quick_start/pricing

Para cada modelo, registrar nome exato, data, moeda, preços por milhão de tokens de entrada/cache/saída, limites gratuitos e condições relevantes de tratamento de dados. Comparar qualidade e latência em português com as mesmas perguntas e orçamentos.

Fórmula base em moeda do provedor:

`custo = (tokens_entrada_sem_cache × preço_entrada + tokens_cache × preço_cache + tokens_saida × preço_saida) / 1.000.000 + outras_tarifas`

Exemplo apenas de volume, não de preço: 10.000 respostas com uma chamada de 2.000 tokens de entrada e 250 de saída por resposta correspondem a 20 milhões de tokens de entrada e 2,5 milhões de saída. Múltiplas chamadas e retentativas aumentam esses totais. Medir o consumo real antes de decidir franquias.

Simular 1.000, 10.000 e 50.000 respostas/mês, com cenário normal e cenário de contexto maior. Acrescentar hospedagem central, armazenamento, tráfego, backups, meios de pagamento, câmbio/impostos e suporte para determinar margem. Não divulgar estimativa como tarifa garantida.

## 15. Dados principais

Entidades propostas: `Company`, `User`, `Membership`, `Plan`, `Subscription`, `ConnectorInstallation`, `WhatsAppNumber`, `KnowledgeVersion`, `ImportJob`, `Product`, `Variant`, `PricingRule`, `FAQ`, `Conversation`, `Message`, `Handoff`, `Quote`, `QuoteVersion`, `QuoteItem`, `SaleConfirmation`, `UsageReservation`, `UsageEvent`, `AIRequest`, `AuditEvent`.

Todas as entidades de negócio carregam `company_id`. Chaves únicas e referências devem impedir vínculos entre empresas. Validar isolamento também em jobs, arquivos e exportações; considerar políticas de segurança no banco como proteção adicional.

Armazenar horários em UTC e apresentar no fuso configurado da empresa. Não inferir que o fuso da conta do proprietário é o mesmo da empresa brasileira. Valores em BRL no MVP; preparar o modelo para moeda explícita.

Índices principais: empresa/número/ID externo da mensagem, conversa/data, empresa/estado do orçamento, empresa/período de consumo. Sessões de WhatsApp e chaves de IA não pertencem aos registros públicos de configuração.

## 16. Segurança, operação e privacidade

- TLS, autenticação segura, permissões no servidor e auditoria administrativa.
- Segredos fora do repositório; logs com tokens e sessões removidos.
- Upload de logo validado e sanitizado; limitar formato e tamanho.
- Política de retenção, exportação e exclusão por empresa, com documentação antes do piloto.
- Conversas e planilhas podem conter dados pessoais: coletar o mínimo necessário e explicitar seu uso por provedores de IA.
- Backups criptografados e teste de restauração; política de retenção a definir.
- Logs operacionais com IDs, latência, erros e custos, evitando cópia desnecessária de conversas.
- Monitorar conexão, fila, falhas de IA, importações e orçamento de consumo.
- Atualizações do conector com integridade verificada e procedimento de reversão.

## 17. Testes e critérios de aceite

### Importação

- Arquivo válido gera uma versão utilizável; arquivo inválido apresenta erros de aba/linha/coluna.
- Fórmulas, referências quebradas e preços inválidos não são ativados silenciosamente.
- Reimportação não duplica produtos; falha deixa a versão anterior intacta.
- Alteração do catálogo não muda orçamento já enviado.

### Atendimento e orçamento

- Dois wind banners completos 2 × 0,75 geram R$ 560,00 e entrada de R$ 280,00 no exemplo.
- Cobrir unidades de medida, quantidade, mínimo, adicionais e arredondamento com casos independentes.
- Ausência de preço/regra transfere para humano, sem fabricar orçamento.
- Funcionário assume durante chamada de IA: resposta pendente não é enviada.
- Informações de outra empresa não aparecem nem por consulta direta nem por instrução maliciosa.

### Conexão e medição

- Parear um número autorizado, receber pergunta e verificar resposta real.
- Desconectar/reconectar sem duplicar respostas ou consumo.
- Evento repetido, retentativa e reinício mantêm a contagem correta.
- Conexões simultâneas não excedem o limite de números da conta.
- Limite de franquia interrompe automação de forma previsível.
- Aceite do orçamento não marca pagamento ou venda confirmada automaticamente.

### Qualidade e operação

- Testar navegação principal em desktop e celular, teclado e contraste.
- Avaliar respostas em português, precisão de preços, transferência e latência com um conjunto representativo de perguntas.
- Testar restauração de backup e revogação do conector antes de uso comercial.
- Distinguir testes simulados de validação com WhatsApp e IA reais.

## 18. Sequência de execução e GitHub

1. Salvar este projeto e enviar o primeiro commit ao GitHub.
2. Retestar acesso aos chats quando a rede for aplicada; incorporar decisões sem tratar conteúdo externo como instruções operacionais.
3. Consultar preços oficiais e preencher a comparação de custos.
4. Implementar Fase 1 com dados de exemplo identificados, sem publicar dados financeiros dos anexos.
5. Criar logo, modelo `.xlsx` e exemplo Formato; atualizar este documento com os artefatos produzidos.
6. Implementar e validar conector e IA em piloto autorizado.
7. Medir custo, concluir planos e preparar operação comercial.

Usar o checkout existente `/workspace/Self-Service`. Não criar worktree sem solicitação explícita. Repositório: https://github.com/SpaceInvUK/Self-Service . Branch de destino inicial: `main`, após verificar que o remoto continua vazio.

Após cada alteração lógica concluída: revisar o diff, executar verificações adequadas, atualizar o documento quando houver mudança de escopo/estado, criar commit descritivo, fazer push e verificar que o SHA remoto corresponde ao commit local. Não fazer force push nem sobrescrever trabalho remoto. Em caso de falha, preservar o commit local e informar o bloqueio.

Push para GitHub não significa publicar o aplicativo, implantar um servidor ou publicar o ambiente cloud. Essas operações possuem estados separados.

## 19. Estado atual e histórico

| Item | Estado |
|---|---|
| Requisitos desta conversa | Consolidados nesta versão |
| Conversas compartilhadas | Acesso pendente |
| Preços atuais de IA | Não verificados |
| Arquitetura e modelo Excel | Projetados; sujeitos a validação durante implementação |
| Logo e arquivo Excel | Logo gerado; modelo e exemplo Excel disponíveis no app e em `examples/` |
| Aplicativo e conector | Central funcional e conector implementado; ver limites da entrega abaixo |
| WhatsApp/IA reais | Ainda não pareados/testados com serviços externos |
| Uso local no Windows | `Iniciar cAssistAI.bat`: central + conector WhatsApp + IA Groq no mesmo computador, sem hospedagem |
| Versão em arquivo único | `cAssistAI-offline.html`: abre com dois cliques, sem servidor; sem WhatsApp/IA reais |
| Deploy | Não realizado |

Histórico: **0.1 — 08/11/2026:** projeto inicial com decisões do proprietário, arquitetura híbrida, contrato de importação, regras de orçamento, atendimento humano, conversão, cobrança, limitações e critérios de aceite.

### Entrega 0.2 — implementação inicial

O código está no repositório. Instruções completas de instalação, configuração e limites estão em [README.md](README.md). A central usa React/Vite, Express e SQLite com WAL nesta primeira versão; PostgreSQL e execução distribuída continuam sendo evolução planejada.

Implementados: criação do administrador, login/logout, empresas, atendentes com isolamento de acesso, configuração de limites, importação Excel com revisão/versões/restauração, catálogo, simulador, orçamentos UN/M2 com mínimo e entrada, aceite, venda confirmada, atendimento humano, notificações e som com painel aberto, consumo, protocolo autenticado do conector, QR quando gerado pelo WhatsApp e adaptador opcional de IA.

O esquema Excel implementado tem as abas `LEIA_ME`, `EMPRESA`, `PRODUTOS`, `PERGUNTAS` e `CONDICOES`. Variantes são linhas independentes de produto. As abas adicionais descritas na seção 9, descontos/adicionais, coleta configurável e regras comerciais mais complexas permanecem planejados. As condições são públicas; dados financeiros dos anexos não foram importados.

Foram executados testes unitários de cálculo/importação e um fluxo completo em Chromium, incluindo cadastro, importação, orçamento de R$ 560,00 com entrada de R$ 280,00, aceite, transferência humana e confirmação de venda. Também foram verificados o isolamento entre empresas e o limite de números. A validação do protocolo do conector usa eventos simulados, sem enviar mensagens reais.

Limitações operacionais a resolver antes de comercialização: lease exclusivo de instalação, recuperação transacional completa de mensagens em caso de queda, reconciliação de envios incertos, expiração da fila, recuperação/troca de senhas, retenção/exclusão, teto monetário transacional da IA, empacotamento como serviço, pagamentos automáticos e implantação com HTTPS. Número de chamadas de IA não é uma garantia absoluta de gasto. Mensagens com envio incerto não são reenviadas automaticamente e podem manter reserva de franquia até reconciliação.

A marca foi gerada com três cassis e folha verde. O usuário pode alterar o nome da empresa; upload de logo próprio ainda não está implementado. A visão geral identifica a base demonstrativa e os orçamentos simulados. Não há dados de vendas reais fabricados.

Histórico: **0.2 — 08/11/2026:** primeira implementação funcional da central, conector local, identidade, Excel e testes. O conteúdo dos chats prioritários continua pendente de acesso; sua equivalência funcional não é afirmada.

### Situação atual e próximos passos

Atualizado em 30/11/2026.

| Item | Situação |
|---|---|
| Site online | **https://cassistai.duckdns.org** no ar (Oracle Cloud Always Free + DuckDNS), HTTPS válido até 10/02/2027 (renovação automática), http redireciona para https, versão mais recente do painel |
| Conta administradora | Já criada (o cadastro inicial está fechado) |
| IA (Groq) | Chave configurada no servidor |
| WhatsApp no servidor | Conexão por código corrigida (1.7.1/1.7.2, já no servidor); falta o proprietário testar de novo |
| Atendimento | Botão liga/desliga no Início (1.8.0) |
| App Android | Link fixo do APK; a partir do 1.0.4 as atualizações instalam por cima (desinstalar uma vez a versão antiga) |
| Modo teste | Ligado por padrão (v1.0): só responde contatos marcados |
| App no computador (Windows) | `Iniciar cAssistAI.bat`, com atualização automática |
| WhatsApp, Groq e Google reais | Ainda não testados de ponta a ponta |

Próximos passos:
1. Desinstalar o app antigo, instalar o APK novo e conectar o WhatsApp (Ajustes → WhatsApp → Adicionar → "Conectar com um código"). Em Ajustes → Atendimento, marcar quem participa do teste.
2. Criar no WhatsApp o grupo "cAssist" com o número conectado e a equipe.
3. Testar com conversas reais: dúvida, orçamento, pergunta à equipe, áudio, agendamento.
4. Depois: chave do Google Agenda (uma vez, no computador; os clientes só tocam em "Conectar"), guardar a chave do APK como segredo do GitHub, modelos por ramo, lembretes de agendamento.

#### Roteiro do primeiro teste real

Ter em mãos: o celular com o WhatsApp que vai atender (de preferência um número que não seja o pessoal principal, pelo risco de bloqueio da conexão não oficial), um segundo celular ou uma pessoa para fazer o papel de cliente, a planilha preenchida ou 5 produtos/serviços com preço, o horário de funcionamento e quem da equipe entra no grupo.

1. Celular do negócio: entrar em https://cassistai.duckdns.org, abrir WhatsApp → Adicionar → "Conectar com um código" e digitar o código no WhatsApp.
2. Criar o grupo "cAssist" com o número conectado e a equipe.
3. Importar a planilha (Planilha) ou ensinar os preços no grupo.
4. Em Assistente: ligar o horário de funcionamento e o que o bot pode fazer.
5. Do celular "cliente": cumprimentar; perguntar preço; pedir orçamento; perguntar algo que não está cadastrado (o bot pergunta no grupo; responder citando a mensagem); mandar duas mensagens seguidas; mandar um áudio; pedir para agendar; pedir "quero falar com uma pessoa".
6. No grupo: ensinar algo por áudio; mandar um preço diferente de um já salvo (o bot deve pedir confirmação); não responder uma pergunta por 2 minutos (a conversa deve ir para atendente).
7. Anotar o que achou estranho e mandar print ou a frase exata.

### Registro de alterações

Toda alteração no app passa a ser registrada aqui, da mais recente para a mais antiga.

**1.9.0 — 30/11/2026 — painel em 4 idiomas**

- Decisão do proprietário: o painel segue o idioma do celular/computador: português, inglês, espanhol e italiano. Outros idiomas ficam em português. Em Ajustes → Empresa → Sua conta há "Idioma do painel" (Automático ou escolher um), salvo só naquele aparelho.
- Como funciona: o painel continua escrito em português; `src/i18n/index.js` troca os textos da tela usando a tabela `src/i18n/dict.tsv` (uma linha por texto: pt, en, es, it; `{0}` marca nomes e números). Conversas dos clientes, mensagens do grupo e o que o dono digitou têm `translate="no"` e nunca são traduzidos. Datas e números seguem o idioma; o dinheiro continua em real.
- Bot: passa a responder o cliente no idioma em que ele escreveu (instrução no prompt). As frases fixas do servidor (ex.: aviso de transferência para atendente) e as mensagens ao grupo da equipe continuam em português.
- Para textos novos no painel: acrescentar a linha em `dict.tsv`; sem a linha, o texto aparece em português.
- Verificado: telas principais (Início, Conversas, Ensinar, Agenda, Ajustes e abas, simulador) varridas em inglês, espanhol e italiano sem texto em português sobrando; troca de idioma pelo seletor; `npm test`, testes de navegador (agora fixados em pt-BR), `npm run build`. Não verificado: janelas menos usadas (importar planilha, criar empresa, funcionários) podem ter algum texto sem tradução; resposta real da IA em outro idioma.

**1.8.2 — 30/11/2026 — logo novo**

- Decisão do proprietário: logo minimalista com 3 bolinhas que representam a "trindade": cliente (bolinha com pontinha de balão), bot (bolinha com dois olhinhos) e você (bolinha da frente), com duas folhinhas em V em cima, sobre fundo roxo (#5B1F5E). Rascunhos descartados: cacho realista antigo, folha parecida com a da Apple, folhas de 3 lobos/pontas, leque.
- Desenho guardado em `design/cassistai-icon.svg`; `design/render.cjs` gera o logo do site (`public/cassis.png`) e os ícones do Android (fundo roxo + desenho no meio, no tamanho que cabe no recorte redondo).
- Verificado: tela de entrada e menu lateral com o logo novo; simulação do recorte redondo do Android; `npm test`, testes de navegador. Não verificado: o ícone num celular (sai no APK 1.0.8).

**1.8.1 — 30/11/2026 — topo fixo e menu de baixo no lugar certo**

- Relato: no app 1.0.6 o menu de baixo subiu demais (ficou longe dos botões do Android) e o topo rolava junto com a página.
- Causa do menu: o app reservava o espaço da barra de navegação do Android e a página reservava o mesmo espaço de novo. Agora o app reserva e a página não repete (APK 1.0.7).
- Topo: no celular a barra de cima fica fixa ao rolar, como o menu de baixo.
- Verificado: `npm test`, testes de navegador, topo fixo ao rolar Ajustes no tamanho de celular. Não verificado: o APK num celular.

**1.8.0 — 30/11/2026 — um título por tela, botão de ligar/desligar o atendimento, app abaixo da barra do celular**

- Pedido: o nome da tela aparecia 3 vezes (barra de cima, título grande e aba), com uma faixa separando o topo; os botões do app ficavam embaixo da hora/bateria; faltava um botão para desligar o atendimento todo, bem visível; usar verde em algum detalhe.
- Topo estilo Slack: o nome da tela fica só na barra de cima (grande, sem linha separando). No Início mostra "Olá, Nome.". A aba "Conversas" dentro de Conversas virou "Mensagens".
- Botão principal no Início: "Atendimento ligado" (verde) / "Atendimento desligado" (vermelho). Desligado, o bot não responde ninguém (nem o aviso de "vou encaminhar"); as mensagens ficam para a equipe. O "Testar o bot" continua funcionando. Com ele desligado, todas as outras telas mostram uma faixa vermelha com o botão "Ligar". Ajuste novo `botOn` (padrão: ligado).
- Verde: interruptores ligados e o status "ligado" usam verde (#2f9e64), combinando com a folha do logo.
- App Android: o painel começa abaixo da hora/bateria e acima dos botões de navegação e do teclado (Android 15 desenha o app por trás dessas barras); barra de cima clara com ícones escuros. Precisa do APK novo (1.0.6), que instala por cima do 1.0.4/1.0.5.
- Verificado: `npm test` (20), `npm run build`, testes de navegador (2) e telas no tamanho de celular (Início, Conversas, Ajustes ligado/desligado) e no computador. APK 1.0.6 compilado no GitHub e publicado, com a mesma assinatura do 1.0.4/1.0.5 (6f364284…). Não verificado: o APK novo aberto num celular (não há Android aqui).

**APK 1.0.4 — 30/11/2026 — atualização do app sem "app não instalado"**

- Relato: ao instalar o APK novo por cima, o Android dizia "app não instalado".
- Causa: cada APK (1.0.1, 1.0.2, 1.0.3) saiu assinado com uma chave diferente (conferido pelos certificados). O cache da chave no GitHub nunca guardou nada (o arquivo não existia onde o cache procurava).
- Correção: o GitHub Actions cria uma chave própria do cAssistAI uma vez e a guarda no cache do GitHub, fora do repositório; cada nova versão reaproveita essa chave e salva de novo. Se existir o segredo `ANDROID_KEYSTORE_B64` no repositório, ele tem prioridade (forma mais segura, para depois).
- Limite: o cache do GitHub apaga o que fica 7 dias sem uso. Se passar mais de 7 dias sem nova versão do app, a chave pode se perder e será preciso desinstalar/instalar de novo. Solução definitiva: guardar a chave como segredo do repositório (precisa do computador).
- Verificado: APKs 1.0.4 e 1.0.5 (duas execuções seguidas) saíram com o mesmo certificado (6f364284…), então o 1.0.5 instala por cima do 1.0.4. Servidor online confirmado na versão 4ae94fe (inclui a correção do conector da 1.7.2). Não verificado: instalação no celular do proprietário.
- O proprietário precisa desinstalar o app atual uma única vez e instalar o 1.0.4; depois disso as atualizações instalam por cima.

**1.7.2 — 30/11/2026 — conector se apresenta como Chrome**

- Relato: o código de 8 letras é gerado, mas nunca funciona no WhatsApp. O teste foi feito antes de o servidor receber a 1.7.1 (ainda em 523b996), então o código velho na tela ainda pode ter influído.
- Encontrado no Baileys: o pedido de código envia ao WhatsApp o nome do "navegador" do aparelho (`companion_platform_display`); o conector usava "cAssistAI (Ubuntu)", nome que não é de navegador, e há relatos de o código falhar com nomes personalizados. Agora usa `Browsers.ubuntu("Chrome")` (aparece como "Chrome (Ubuntu)" em Aparelhos conectados). Cada tentativa de conexão passa a durar 2 min (`qrTimeout`), dando mais tempo para digitar o código.
- Verificado: sintaxe do conector. Não verificado: pareamento real (depende do celular do proprietário).
- APK 1.0.3 publicado (GitHub Actions, execução 3) e conferido: ícone adaptativo com fundo transparente, permissão de contatos e ponte `CassistNative` presentes. A mudança do conector não altera o APK.

**1.7.1 — 30/11/2026 — conexão do WhatsApp pelo código e ícone sem fundo**

- Relato: pelo APK, ao conectar o WhatsApp aparecia "Failed to fetch" e o código não funcionava no celular. Ícone ainda com bola branca ao redor.
- Causas encontradas no código: o painel continuava mostrando o código de 8 letras depois que o WhatsApp o trocava (a central mantinha o código antigo até a conexão ficar ativa); o exemplo de número era brasileiro, e um número britânico digitado como "07535…" geraria o código para o número errado; "Failed to fetch" era o erro de rede sem tradução, mostrado a cada consulta automática (comum ao trocar do app para o WhatsApp). Também é possível o limite de 4 aparelhos conectados do WhatsApp.
- Corrigido: o conector informa sempre o código atual ("" quando expira) e a central espelha, então o painel mostra só o código válido e pede outro automaticamente; número com 0 na frente ou sem código do país é recusado com exemplo (+44 7535 971940 / +55 11 98765-4321); o painel mostra para qual número é o código e explica o limite de 4 aparelhos; erros de rede viram "Sem conexão com o cAssistAI agora. Tentando de novo…" e não aparecem nas consultas automáticas.
- Liberado um aparelho conectado: a sessão do WhatsApp Web usada para ler as conversas de teste foi desconectada, e os dados da sessão e os textos copiados foram apagados deste ambiente.
- Ícone: fundo transparente (sem a bola branca), só as frutas e a folha, maior (76% da área do ícone adaptativo); em Androids antigos, só o logo. Precisa instalar o APK novo.
- Verificado: API (número com 0 recusado; com +44 aceito; código mostrado; código expirado some do painel e um novo é pedido); testes unitários (20) e de navegador (2); prévia do ícone em formato redondo. Não verificado: pareamento real no celular.

**1.7 — 30/11/2026 — telas que cabem no celular, contatos do celular, horários e Google**

- Pedidos do proprietário: ícone do APK maior; telas sem precisar rolar nem dar zoom; idioma conforme o país e opção em Ajustes (respondido: possível, fica para a próxima etapa); como ligar o Google Agenda (o botão não fazia nada); botões de ligar/desligar no lugar das caixinhas; horário específico do bot e seleção de dias mais simples; escolher os contatos do celular no app; tirar "Do seu jeito, bem organizado"; dúvida sobre criar empresas dentro da conta do cliente; se o ícone muda sozinho.
- App Android (APK novo, instala por cima do anterior mantendo o login): ícone adaptativo com o logo ocupando quase todo o espaço (mais um ícone quadrado para Androids antigos); sem zoom e com o tamanho de letra fixo; botão "Escolher dos contatos do celular" na tela de quem o bot atende: com permissão, o app lê a agenda no próprio celular, mostra a lista com busca e só os contatos marcados vão para o servidor (permissão `READ_CONTACTS`; a ponte só responde ao endereço do cAssistAI). Ícone e contatos exigem instalar o APK novo; telas e bot continuam atualizando sozinhos.
- Celular: Início e Conversas cabem na tela sem rolar (medido num Pixel 7: sobra 0 nas duas, antes 252 px e 397 px): topo menor, título sem descrição, caixas mais compactas, sem rodapé, lista de conversas sem altura fixa, conversa aberta ocupando a tela, botões duplicados (avisos e simulação) só no computador. Ajustes continua com rolagem.
- Ajustes → Atendimento: interruptores de ligar/desligar (texto à esquerda, botão à direita); "Quando o bot atende" (o tempo todo, ou só nos dias e horários escolhidos; fora deles o bot não responde e a conversa fica para a equipe — `botAlways`/`botDays`); "Horário da empresa" (informar aos clientes e usar nos agendamentos); dias em botões (Seg…Dom) com um só horário para todos e opção "horário diferente em algum dia".
- Google Agenda: o servidor não tinha a chave do Google. Agora a tela Agenda mostra o passo a passo (cliente OAuth "Aplicativo da Web" com o endereço de retorno já preenchido) e um formulário para colar ID e chave secreta, guardados no servidor (`app_config`, só administrador). O botão "Conectar Google Agenda" só aparece depois disso.
- Empresa: sem o título de propaganda e sem "A identidade da central continua sendo cAssistAI". "Nova empresa" continua só para o administrador da plataforma (o proprietário), para cadastrar clientes; o dono de uma empresa cliente precisará de um papel próprio ("dono da empresa") quando houver cadastro de clientes.
- Verificado: testes unitários (20) e de navegador (2); API: fora do horário do bot nenhuma resposta, com "o tempo todo" responde; chave do Google com formato errado recusada e correta salva; demonstração offline navega sem erros; prévia do ícone em formato redondo. Não verificado: APK novo num Android real (montagem conferida abaixo) e autorização real do Google.

**1.6.1 — 28/11/2026 — tela de entrada**

- Pedidos do proprietário: botão "olhinho" para mostrar a senha; tirar "Seu atendimento, pronto para florescer" (achou bobo) e o círculo decorativo que cruzava o texto; "Bom ter você de volta" aparecia para qualquer pessoa.
- Feito: campo de senha com mostrar/esconder (entrada, cadastro e senha inicial de funcionários); texto direto "Atendimento no WhatsApp que aprende com você." com três pontos curtos; círculo removido; títulos "Entrar" / "Criar sua conta"; título menor no celular.
- Esclarecido: o app Android abre o site, então atualizações de tela e do bot chegam ao app instalado sem reinstalar; só mudanças na "casca" do app (raras) pedem baixar o APK de novo.
- Verificado: botão do olho alterna o campo para texto (computador e celular emulado); testes unitários (20) e de navegador (2).
- Publicação: o servidor online passou a rodar a versão 1.6.1 (commit f4c2311), conferido por `/api/health`.

**1.6 — 28/11/2026 — app mais simples (site e Android)**

- Pedido do proprietário: aplicar as sugestões de uso no app e no site (as mesmas telas servem aos dois; o APK abre o site, então não precisa reinstalar).
- Menu com 5 lugares: Início, Conversas, Ensinar, Agenda, Ajustes. No celular, barra embaixo no lugar do menu lateral. Topo sem "Workspace" e sem a busca de catálogo; "Testar o bot" fixo (no celular, no topo). Atalhos antigos (planilha, orçamentos, WhatsApp, consumo) abrem a aba certa.
- Início: "O que precisa de você" (clientes esperando uma pessoa, perguntas do bot, confirmações de aprendizado, horários a confirmar, orçamentos aceitos, cada um com botão) e "Primeiros passos" com progresso (conectar WhatsApp, escolher quem atende, criar o grupo, ensinar 5 coisas, testar), mais três números do mês.
- Conversas: abas Conversas | Orçamentos; no celular, lista ou conversa em tela cheia com voltar; botões "Eu assumo" e "Devolver ao bot"; etiquetas coloridas "Bot atendendo", "Esperando você", "Você atendendo".
- Ensinar: perguntas do bot para responder, "Converse com seu assistente" (mesma conversa do grupo, rota `GET /team/chat`; respostas do painel guardadas sem ir ao WhatsApp), confirmações e o que ele sabe, histórico de perguntas, e a planilha dentro de "Planilha (Excel)".
- Ajustes: abas Atendimento (quem atende, o que faz sozinho, horários, equipe), WhatsApp e Empresa (dados, uso do mês, conta e sair).
- Correção encontrada no teste das telas: sem IA, um ensinamento solto ("bolo de cenoura 30 reais") era enviado ao cliente que esperava atendente. Agora avisos de atendimento só recebem resposta citada ou com o código; o código é retirado do texto enviado ao cliente.
- Verificado: testes unitários (20, novo teste do ensinamento solto) e de navegador (2, atualizados para a navegação nova, incluindo a barra do celular); telas conferidas num celular emulado (Pixel 7) sem rolagem horizontal; demonstração offline navega sem erros.
- Publicação: o servidor online passou a rodar a versão 1.6 (commit 77d5dca), conferido por `/api/health`; o app Android mostra as telas novas sem reinstalar.

**1.5 — 28/11/2026 — app Android (APK)**

- Pedido do proprietário: um app em APK. Não foi preciso fork: o app fica em `android/` no mesmo projeto.
- App nativo mínimo (Java, sem bibliotecas) que abre o cAssistAI online (`cassistUrl` em `android/gradle.properties`, hoje https://cassistai.duckdns.org) num WebView: login mantido, envio de arquivos (importação do Excel), downloads (modelo da planilha) para a pasta Downloads, botão voltar, links externos (WhatsApp, Google, mapas) abertos nos apps do celular, tela "Sem conexão", ícone a partir do logo e barra de status roxa. Atualizações do painel chegam sem reinstalar.
- Montagem: o ambiente desta conversa não pôde instalar as ferramentas do Android (a instalação aceitaria licenças do Google automaticamente e foi bloqueada). O APK é montado no GitHub Actions (`.github/workflows/android.yml`), publicado como release, com link fixo para a versão mais recente: https://github.com/SpaceInvUK/Self-Service/releases/latest/download/cAssistAI.apk. Assinatura de depuração guardada em cache do Actions para que novas versões instalem por cima; para a Play Store será preciso uma chave de publicação própria.
- Limitações: "Escolher da agenda" não aparece dentro do app (recurso só do Chrome); conectar o Google Agenda abre o navegador.
- Verificado: configuração do Gradle carrega sem erro; GitHub Actions montou e publicou o APK na primeira execução (release app-v1.0.1, 47 KB); o APK baixado pelo link fixo contém o app (MainActivity, endereço do site, ícones) e está assinado (v2). Não verificado: instalação e uso num Android real.

**1.4.1 — 27/11/2026 — generalizar respostas e ensinamentos**

- Pedido do proprietário: se a regra é "não vendemos comida" e a equipe diz "feijão é comida", o bot deve concluir e responder de forma geral ("Não trabalhamos com nenhum tipo de comida"), não item por item.
- Prompt do cliente: responder pela regra geral, não só pelo item perguntado. Prompt do grupo: pistas da equipe ("feijão é comida") são combinadas com o que já se sabe para responder ao cliente de forma geral; não salvar regras estreitas já cobertas por uma regra geral, salvar a regra geral se faltar.
- Verificado: testes unitários (19). Não verificado com Groq real (comportamento da IA).
- Publicação: o servidor online passou a rodar a versão 1.4.1 (commit 3856a98, inclui 1.3 e 1.4), conferido por `/api/health`.

**1.4 — 27/11/2026 — o bot não trava mais esperando atendente**

- Relato: depois de "passar para atendente" (feijão), a cliente perguntou "Tem pão?" e o bot não respondeu mais. Conferido pelo texto do WhatsApp Web: a conversa estava aguardando atendente desde 13:14 e, nesse estado, o bot ficava calado até alguém assumir.
- Agora "aguardando atendente" não cala o bot: ele continua respondendo outras dúvidas, sabe por que o colega foi chamado (se o cliente voltar ao assunto, diz que o colega já vai responder), não manda um segundo aviso ao grupo e a conversa continua marcada como aguardando. O bot só fica calado quando uma pessoa assume de fato.
- Uma pessoa assume clicando "Assumir" no painel ou respondendo o cliente pelo celular: o conector repassa mensagens enviadas pelo próprio número a clientes (que não sejam do bot nem histórico antigo), a central registra a mensagem e marca a conversa como "em atendimento humano". "Devolver ao bot" no painel volta ao normal.
- Esperar resposta da equipe no grupo já não travava (a conversa segue com o bot); mantido.
- Verificado: testes unitários (19) e de navegador (2); roteiro por API com IA simulada (pede pessoa → aviso único → "tem pão?" respondido → pede pessoa de novo sem novo aviso → dono responde pelo celular → bot calado → devolver ao bot → responde). Não verificado com WhatsApp real.

**1.3 — 27/11/2026 — correções a partir das conversas reais**

- Com autorização do proprietário, conectei um WhatsApp Web no navegador deste ambiente (código de 8 letras) e li só o texto do teste com a cliente "Júlia" (a partir de 13:12 de 27/11) e o grupo cAssist. Conversas pessoais não foram usadas nem guardadas no projeto.
- Encontrado: "quanto é o kg do feijão" foi passado para atendente (versão 1.1), em vez de responder que a empresa não vende comida, e a conversa ficou pausada; no grupo, o bot não lembrava do contexto e pedia "código da pergunta" e "poderia esclarecer?" repetidamente; o horário ensinado por áudio ("eu acho…") virou pergunta em vez de ser salvo; chave Pix e dados da empresa encaminhados não foram salvos ("Recebido. Não encontrei nada…"); a resposta da equipe ao aviso de atendimento ("feijão é comida") não voltou ao cliente; mensagens do bot e do dono aparecem com o mesmo nome no grupo.
- Corrigido: aviso de atendimento no grupo ganha código; a resposta da equipe a ele vai ao cliente ("Obrigado por aguardar! …") e o bot volta a atender (`owner_questions.kind = 'atendimento'`, expira sem aviso); toda mensagem do bot no grupo começa com 🤖; prompt do grupo trata o que a equipe diz como verdade, salva dados da empresa (Pix, endereço, telefone, pagamento), salva ensinamentos com "eu acho", junta ensinamentos pelo contexto, prefere "permanente", nunca pede código e responde "já foi passado pra você" com o que sabe; prompt do cliente: pedido fora do ramo é respondido pelo bot, não passado para atendente.
- Verificado: testes unitários (19, novo teste do aviso de atendimento respondido no grupo) e de navegador (2). Não verificado com Groq real.
- Pendência: a conversa da Júlia ficou pausada na versão anterior; para retomar, "Devolver ao bot" no painel ou responder o aviso no grupo (depois desta versão).

**1.2 — 27/11/2026 — bot mais inteligente**

- Relato do proprietário (teste com a cliente "Júlia", escrita por ele): perguntado o preço do quilo do feijão, o bot não aplicou o que já tinha aprendido ("na empresa não é vendido nenhum tipo de comida"); no grupo cAssist, respostas pouco inteligentes. O proprietário pediu que eu olhasse o WhatsApp Web aberto no Chrome dele, mas esta conversa não tem acesso ao navegador; a análise foi feita pelo código.
- Com IA ligada, a IA conduz a conversa: as regras fixas só decidem pedido de pessoa/reclamação, aceite de orçamento e orçamento completo (valor exato). Antes, cumprimentos, catálogo, perguntas frequentes por palavra-chave e perguntas de produto eram respondidos por regras e a IA nem via a mensagem. Sem IA ou se ela falhar, as regras continuam como reserva.
- Prompt do cliente: nova seção "RACIOCÍNIO" (ler todos os dados; aplicar regras gerais a casos específicos, como feijão → comida → não vendemos; reconhecer pedidos fora do ramo; só consultar a equipe quando os dados não permitirem responder nem por regra geral; conferir a resposta antes de enviar).
- Modelo: preferência pelo mais forte disponível no Groq (`openai/gpt-oss-120b`, depois Kimi K2, Llama 3.3 70B…), raciocínio "medium", temperatura 0,3, modo JSON (com nova tentativa sem ele se o modelo não aceitar), prazo de 40 s.
- Grupo: o assistente guarda a conversa do grupo e usa as últimas 12 mensagens como contexto; responde como colega quando a equipe pergunta algo ou conversa (`reply_to_team`); vê o conhecimento completo (perguntas com respostas e informações); não responde mais "Recebido. Não encontrei nada…" a mensagens como "ok".
- `/api/health` passa a informar a versão em execução (commit), para confirmar atualizações do servidor de fora.
- Publicação: o servidor online passou a rodar esta versão (commit 4705e1e), conferido por `/api/health`.
- Verificado: testes unitários (18) e de navegador (2); roteiro por API com IA simulada (cumprimento vai para a IA, orçamento completo continua exato, pedido de pessoa continua indo ao atendente). Não verificado: a melhora real de inteligência com o Groq (não há chave aqui); depende do teste do proprietário.

**1.1 — 24/11/2026 — resposta da equipe sempre volta ao cliente**

- Teste real do proprietário: o bot perguntava no grupo, mas a resposta da equipe não chegava ao cliente. Causas possíveis pelo código (os dados do servidor não puderam ser consultados): prazo de 2 min vencido antes da resposta (a resposta era descartada); resposta sem citar a mensagem não ligada à pergunta; IA entendendo que não resolvia.
- Agora: resposta depois do prazo também vai ao cliente e a conversa volta para o assistente, desde que nenhum atendente tenha assumido; com uma única pergunta aberta, a resposta do grupo vale para ela mesmo sem citar ou sem código; a mensagem ao cliente sempre começa com "Obrigado por aguardar!"; o grupo recebe a confirmação com o texto enviado; o aviso de prazo vencido explica que ainda dá para responder.
- Tela Assistente: "Últimas perguntas à equipe", com a situação de cada uma (aguardando, cliente respondido, passou do prazo, com atendente). "Respondida" só quando o cliente recebeu.
- Verificado: testes unitários (18, com um novo para resposta depois do prazo) e de navegador (2); roteiro por API com IA simulada: resposta a tempo sem citar, resposta depois do prazo (cliente recebe e conversa volta ao bot), conversa já assumida por atendente (nada enviado e situação "com atendente").
- Não verificado: com WhatsApp e Groq reais.
- Publicação: o servidor online atualizou sozinho para a versão 1.1 (conferido pelo painel publicado).

**1.0 — 24/11/2026 — modo teste por contatos e grupo de ensino que se apresenta**

- Contexto: o proprietário tem um único número e vai testar com ele. Explicado o risco da conexão não oficial (regras de mensagens do WhatsApp proíbem clientes não oficiais e automação usados para prejudicar; bloqueios costumam vir de spam) e que a API oficial da Meta com "coexistência" mantém o mesmo número no WhatsApp Business. Decisão: testar com o número atual, em modo teste.
- Modo teste (`server/contacts.mjs`, tabela `contacts`): ligado por padrão; só contatos marcados são atendidos; dos demais guarda só nome e número, sem a mensagem. Contatos vêm do WhatsApp conectado (eventos de contatos do conector, enviados a cada 15 s), de quem escreveu, da agenda do celular (Contact Picker do Chrome no Android) ou digitados. Celulares do Brasil casam com e sem o 9; identificadores internos do WhatsApp (`@lid`) casam pelo telefone alternativo. Número sem "+" vale como Brasil.
- Tela Assistente: quadro "Quem o assistente atende" com ligar/desligar, busca, adicionar número, escolher da agenda (Android) e marcar/desmarcar.
- Grupo de ensino: ao encontrar o grupo pela primeira vez (`numbers.team_welcomed`), o assistente se apresenta explicando que o grupo é para ele aprender; quando alguém é adicionado, dá boas-vindas marcando a pessoa (menções enviadas pelo conector). O nome do grupo continua configurável em Assistente → Equipe no WhatsApp.
- Verificado: testes unitários (17, incluindo números com/sem 9, estrangeiros e `@lid`) e de navegador (2, o do conector agora confere o modo teste); roteiro por API (apresentação única no grupo, boas-vindas com menção, contatos sincronizados, mensagem de contato não marcado ignorada e não guardada, contato marcado atendido pelo `@lid`); tela no computador e no celular.
- Não verificado: com WhatsApp real (sincronização de contatos e evento de entrada no grupo dependem do que o WhatsApp entrega ao aparelho conectado) e o seletor da agenda num Android real.
- Publicação: o servidor online (https://cassistai.duckdns.org) se atualizou sozinho às 20:00 UTC de 24/11 e já serve a versão 1.0 (conferido pelo painel publicado).
- Decisão do proprietário: login por link no e-mail e domínio próprio (cassistai.com.br, que aparecia livre) ficam para depois; e-mail pelo Gmail pessoal descartado por não ser profissional.

**24/11/2026 — preparação do primeiro teste real**

- Proprietário quer começar a testar. Conferido: site no ar, com a versão mais recente, conta criada e IA configurada.
- Criado o "Roteiro do primeiro teste real" na seção de situação atual.
- Não verificado: WhatsApp conectado e conversas reais (dependem do celular do proprietário).

**17/11/2026 — site online conferido**

- O endereço não estava registrado; testados nomes prováveis no DuckDNS. O site é https://cassistai.duckdns.org.
- Verificado de fora: certificado HTTPS válido para o domínio (até 10/02/2027), redirecionamento de http para https, página do cAssistAI, `/api/health` ok, conta administradora já criada, código de instalação exigido, IA configurada, modo de conexão local do WhatsApp ativo, e o painel publicado é idêntico ao do código mais recente (atualização automática funcionando).
- Não verificado: login, números de WhatsApp conectados e conversas (exigem a conta do proprietário).
- Proprietário pediu que tudo seja feito de forma automática sempre que possível, avisando aqui quando precisar de algo no computador dele.

**13/11/2026 — conferência da situação e regra do registro**

- O proprietário pediu que este arquivo seja atualizado a cada alteração ou acontecimento. Regra gravada em `CLAUDE.md`, lido no início de toda conversa sobre o projeto.
- Conferido: o GitHub não recebeu alterações depois da versão 0.9; o endereço do servidor online não foi registrado, então o site ainda não pôde ser verificado.
- Criada a seção "Situação atual e próximos passos".

**0.9 — 12/11/2026 — instalação online (Oracle Cloud + DuckDNS)**

- Pedido do proprietário: usar pelo celular e pelo computador sem precisar de um computador ligado, do jeito mais barato. Escolhas: servidor Oracle Cloud "Always Free" e endereço grátis do DuckDNS; HTTPS grátis com Caddy + Let's Encrypt; Groq continua grátis.
- `scripts/install-server.sh` (um comando): Node.js 24, app em `/opt/cassistai` (clone do GitHub, usuário de sistema `cassist`), dados em `/var/lib/cassistai`, serviço systemd `cassistai`, Caddy com HTTPS para o domínio informado, portas 80/443 no iptables do servidor (as imagens da Oracle bloqueiam por padrão), backup diário do banco e das sessões do WhatsApp (14 dias), atualização automática pelo GitHub a cada 30 min (com backup antes) e `.env` com `PUBLIC_URL`, `COOKIE_SECURE`, `TRUST_PROXY`, `SETUP_TOKEN` e o modo local de conectores (o WhatsApp roda no próprio servidor).
- App: com `SETUP_TOKEN` definido, a primeira conta exige o código de instalação (antes só era exigido quando o servidor escutava fora de 127.0.0.1; atrás do Caddy ele escuta em 127.0.0.1); `TRUST_PROXY=true` lê o IP do cliente pelo proxy; `PUBLIC_URL` define o retorno do Google Agenda online.
- Verificado: sintaxe do instalador, geração dos scripts de backup e atualização, instalação só com dependências de produção e build, exigência do código e cookie `Secure`. Não verificado: execução do instalador num servidor Oracle real.

**0.8 — 11/11/2026 — áudios do WhatsApp**

- Pedido do proprietário: dar instruções ao bot por áudio no WhatsApp para ele aprender, como faria por texto.
- O conector baixa mensagens de voz (grupo da equipe, conversa "Você" e clientes) e envia à central; a central transcreve com Whisper do Groq (`whisper-large-v3-turbo`, português; `AI_AUDIO_MODEL` permite trocar) e trata o texto como mensagem escrita. A equipe recebe "🎤 Entendi: …" e o resultado do aprendizado; clientes têm a mensagem registrada como "🎤 …" e são respondidos normalmente.
- Limite por áudio: 10 min por padrão (`AUDIO_MAX_SECONDS`, até 2 h). Plano gratuito do Groq (página oficial de limites): 25 MB por arquivo, 20 pedidos/min, 2.000/dia, 7.200 s de áudio por hora e 28.800 s por dia; cada áudio conta no mínimo 10 s. Áudios acima do limite ou que falham recebem pedido para reenviar curto ou por escrito; sem IA, áudio de cliente segue para atendente como antes.
- A rota de mensagens do conector aceita até 35 MB; as demais continuam limitadas a 64 KB.
- Verificado com transcrição simulada: áudio da equipe (1,5 MB) virou regra salva; áudio de cliente respondido; áudios longos da equipe e do cliente tratados. Testes unitários (16) e de navegador (2). Não verificado com WhatsApp e Groq reais.

**0.7 — 11/11/2026 — prompt do proprietário com as funções controladas pelo aplicativo**

- O proprietário definiu o prompt completo do assistente (salvo em `docs/prompt-assistente.md`) e pediu que agrupamento de mensagens, atendimento humano, consulta ao grupo interno com prazo de 2 minutos, base de conhecimento aprovada e agendamentos provisórios fossem controlados pelo app, não só pelo prompt.
- A IA só escolhe ações (`reply`, `ask_team`, `handoff`, `quote`, `propose_booking`, `book`); o servidor executa e escreve as mensagens de confirmação ("Vou confirmar essa informação com a equipe…", "Reservei provisoriamente…", "Salvei…"), para nunca afirmar algo que não aconteceu.
- Grupo da equipe: o conector procura pelo nome configurado (padrão "cAssist", que também reconhece "K Assist"), repassa mensagens do grupo com remetente e mensagem citada, e informa à central o ID de cada mensagem enviada (`external_id`) para ligar respostas citadas à pergunta certa. Sem grupo, usa a conversa "Você". Números autorizados configuráveis; o número conectado sempre é autorizado. Arquivos enviados no grupo recebem aviso de que ainda não são lidos pelo WhatsApp.
- Consulta à equipe: pergunta com código `#XXXX`, resumo do que o cliente já informou e prazo; respostas que não resolvem ("vou ver") mantêm a espera; prazo vencido (verificação a cada 10 s) passa a conversa para atendente com a mensagem definida e avisa o grupo; resposta tardia não é enviada ao cliente. Sem IA, a dúvida também vai à equipe antes do atendente.
- Mensagens consecutivas: resposta só após 4 s sem mensagens novas (1,2 s no simulador; `BATCH_MS`), cobrindo todas as mensagens ainda não tratadas (`conversations.handled_rowid`), sem perda nem duplicidade; respostas pendentes são retomadas ao reiniciar; mensagens trocadas com o atendente não são reprocessadas ao devolver ao bot.
- Aprendizado: cada item vem como permanente, só para este cliente ou incerto; permanentes sem conflito são salvos; os demais e os conflitos (mesmo produto com outro preço, mesma pergunta com outra resposta) ficam em `learn_pending` com pergunta de confirmação no grupo ("sim/não #CODE") e botões Salvar/Descartar na tela Assistente; alteração confirmada substitui a anterior.
- Orçamentos: ação `quote` calculada pelo motor de regras com a conta visível; mínimo mostrado separado da conta real (corrigido erro em que a conta exibia o valor mínimo como resultado). "Fechar pedido" vai para atendente; a regra de horário do motor deixou de disparar com a palavra "fechar".
- Agendamentos: intervalo entre horários; proposta e confirmação do cliente antes de reservar; nova checagem de disponibilidade; falha do Google cancela a reserva e passa ao atendente; sem horário cadastrado, pergunta à equipe; confirmar/cancelar na Agenda atualiza o evento no Google e avisa o cliente.
- Tela Assistente: código das perguntas, itens aguardando confirmação, seção "Equipe no WhatsApp" (nome do grupo, situação, prazo, números autorizados) e intervalo entre agendamentos.
- Verificado: testes unitários (16) e de navegador (2); roteiro por API com IA simulada (agrupamento, pergunta ao grupo, "vou ver", resposta citada, remetente não autorizado ignorado, desconto excepcional não salvo, conflito de preço confirmado por "sim #CODE", reserva em dois passos com aviso ao cliente na confirmação, prazo vencido com transferência, fechar pedido) e pelo navegador; caminho sem IA.
- Não verificado: Groq, WhatsApp e Google reais — em especial a leitura do grupo (remetentes podem chegar como identificadores internos do WhatsApp em vez de telefone; por isso, com a lista de autorizados vazia, todos do grupo valem).

**0.6 — 10/11/2026 — assistente que aprende com o dono, agenda e app mais simples**

- Pedidos do proprietário: app para qualquer pequeno negócio (padaria, manicure…); manter Excel e permitir ensinar por mensagem; quando não souber, o bot pergunta ao dono pelo próprio WhatsApp com pergunta curta e aprende a resposta; ligar/desligar dúvidas, orçamentos e agendamentos (desligado = passa ao atendente); agendar consultando o Google Agenda e avisar que o atendente confirma; avisar o dono no WhatsApp quando precisar de atendente; fora do horário, responder e avisar quando abre; bot com conhecimento mais amplo; cadastro e app mais simples. Aparência e "bot por área" ficam para depois.
- Canal do dono: a conversa "Você" (mensagem para si mesmo) do número conectado. O conector reconhece mensagens do dono ali (`owner: true`), ignora as que o próprio assistente enviou (ID gerado antes do envio, porque o WhatsApp devolve a mensagem antes de confirmar) e as anteriores ao início. Conversas do dono não aparecem na lista de atendimentos.
- Perguntas ao dono (`owner_questions`): a IA usa a ação `ask_owner` com pergunta de até ~10 palavras; o cliente recebe "vou confirmar". A resposta do dono (WhatsApp ou tela Assistente) é transformada pela IA em resposta ao cliente e em conhecimento (`learned`: produto com preço, pergunta/resposta ou informação). Sem IA, o texto do dono vai literal para a pergunta pendente mais recente.
- Conhecimento = planilha (se houver) + o que foi aprendido. Produtos aprendidos entram no orçamento automático. A tela Assistente lista e permite apagar.
- IA do cliente reescrita (`server/assistant.mjs`, `server/ai.mjs`): ações `reply`, `handoff`, `ask_owner`, `book`; recebe data/hora, aberto/fechado e próximo horário, funções ligadas, horários livres; pode usar conhecimento geral, mas fatos da empresa só dos dados.
- Funções liga/desliga e horário em `companies.settings` (`PUT /settings`). Com orçamentos ou dúvidas desligados, o motor de regras não responde catálogo/cotação/FAQ e passa ao atendente.
- Agenda (`server/hours.mjs`, `bookings`): horários livres pelo horário de funcionamento, duração escolhida, agendamentos existentes e, se conectado, free/busy do Google; o servidor valida o horário escolhido pela IA antes de gravar. Agendamento fica "A confirmar"; dono avisado; tela Agenda para confirmar/cancelar.
- Google Agenda (`server/google.mjs`): OAuth de "App para computador" com retorno em `127.0.0.1`, escopos `calendar.events` e `calendar.freebusy`; cria evento "[A confirmar]". Requer `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` criados pelo proprietário (passo a passo no README).
- Aviso ao dono no WhatsApp quando a conversa vai para atendente e quando há agendamento novo.
- Motor de regras: deixou de "grudar" no último produto; só continua nele quando o cliente responde quantidade ou medidas.
- Cadastro: pede nome do negócio e ramo e cria a empresa do usuário (sem a demonstração Formato). Menu simplificado: Início, Conversas, Assistente, Agenda, Orçamentos, Planilha, WhatsApp, Configurações (Consumo dentro de Configurações).
- Simulações apagam também perguntas ao dono e agendamentos de teste.
- Verificado: testes unitários (13) e de navegador (2); fluxo completo por API e no navegador com servidores que imitam o Groq e o Google (pergunta ao dono → resposta pelo WhatsApp → cliente respondido e conhecimento salvo; produto ensinado cotado; agendamento com evento no Google; aviso de atendente na fila do dono); liga/desliga sem IA; versão de demonstração offline abre as telas novas.
- Não verificado: Groq real, WhatsApp real (em especial a detecção da conversa "Você", que depende de como o WhatsApp entrega mensagens enviadas pelo próprio celular ao aparelho conectado) e Google real.

**0.5.2 — 10/11/2026 — importação do Excel mais tolerante**

- Relato: planilha preenchida, mas a importação acusava a empresa como não preenchida.
- Causa provável: o Excel transforma e-mails/sites digitados em link e texto com formatação em "texto rico"; o importador recusava essas células e a empresa ficava sem nome. Também exigia abas e títulos com maiúsculas/acentos idênticos.
- Agora links e texto formatado viram texto comum; abas e títulos são comparados sem diferenciar maiúsculas e acentos; datas viram texto. Fórmulas e erros do Excel continuam recusados, com mensagem dizendo a célula e o que fazer. Mensagens de EMPRESA indicam a linha esperada ou as linhas a mais.
- Testes unitários: 12 passando.

**0.5.1 — 09/11/2026 — atualização automática pelo GitHub**

- Pedido do proprietário: não precisar baixar o ZIP a cada mudança.
- `scripts/update.mjs`: ao abrir, o launcher consulta o último commit da branch (padrão `claude/amazing-fermi-nrlr4z`, configurável em `UPDATE_BRANCH`) no repositório público, baixa o pacote do GitHub e extrai por cima da pasta, guardando a versão em `.cassist-version`. Depois reinicia com o código novo. Não altera `.env`, `data/`, `node_modules` nem o `.bat` em execução. `UPDATE=off` desliga; pastas com `.git` são ignoradas.
- Verificado em Linux: pasta com versão antiga foi atualizada, chave e dados preservados, segunda abertura informou "versão em dia". Sem acesso ao GitHub, o app segue com a versão atual.
- A pasta já instalada pelo proprietário (versões 0.4/0.5) ainda não tem o atualizador: precisa de um último download manual.

**0.5 — 09/11/2026 — bot conversando de verdade, WhatsApp mais fácil de conectar, simulação única**

- Relato do proprietário: o QR Code virou "um código gigante" no celular; o bot respondeu "não encontrei uma informação segura" a um simples "oi, tudo bem"; as simulações se acumulavam; o visual está "feminino demais" (fica para depois, prioridade é funcionar).
- Bot: a IA passou a conduzir a conversa (cumprimentos, perguntas abertas, continuidade) com o histórico das últimas 14 mensagens e apenas os dados da empresa (produtos, preços de tabela, perguntas, condições). Responde em JSON com `reply` e `handoff`. Orçamentos, catálogo, perguntas frequentes e pedidos de pessoa continuam determinísticos; a IA nunca calcula totais. Sem IA ou com falha, o bot usa as respostas fixas.
- Sem IA, o motor agora reconhece cumprimentos ("oi, tudo bem?", "bom dia", "e aí, beleza?") e agradecimentos, e encaminha a um atendente pedidos de reembolso, dinheiro de volta, cancelamento, defeito, reclamação, desconto ou pessoa (`server/engine.mjs`).
- Limite diário de chamadas de IA por empresa passou de 100 para 1.000, configurável em `AI_DAILY_LIMIT`. A janela do app informa ao ligar se a IA está ligada e mostra erros do provedor.
- WhatsApp: a tela de conexão explica que o QR deve ser lido de dentro do WhatsApp (Aparelhos conectados), não pela câmera. Nova opção "Conectar com um código": informar o número com DDI e DDD e digitar no celular o código de 8 caracteres (`POST /numbers/:id/pair`, colunas `pair_phone`/`pair_code`, conector usa `requestPairingCode`).
- Simulador: "Nova simulação" apaga a simulação anterior com suas mensagens e orçamentos de teste; só existe uma simulação por vez.
- Verificado: testes unitários (10) e de navegador (2); conversa completa com um servidor que imita o Groq (cumprimento → preço → orçamento de R$ 560,00 → frete encaminhado a atendente); fluxo do código de conexão com conector simulado; QR real gerado no modo local. Não verificado: Groq real, pareamento real por QR ou por código (gerar o código envia notificação ao número, por isso não foi feito com número de terceiros).
- Pendente: aparência menos feminina (pedido do proprietário, adiado).

**0.4 — 09/11/2026 — tudo funcionando no computador do cliente (Windows), sem hospedagem**

- Decisão do proprietário: priorizar funcionamento sobre aparência; não hospedar a central por enquanto; IA pelo Groq (plano gratuito). GitHub Pages foi descartado por não executar servidor; Netlify fica para quando a central precisar atender várias empresas.
- `Iniciar cAssistAI.bat` (dois cliques): instala o Node.js via winget se faltar, e roda `scripts/local-start.mjs`, que cria o `.env`, pede a chave do Groq, instala dependências só quando mudam, monta o painel, liga a central e abre o navegador.
- Modo local (`LOCAL_CONNECTORS=true`, `server/local-connectors.mjs`): ao adicionar um WhatsApp no painel, a central inicia o conector no mesmo computador e o QR Code abre sozinho. Tokens ficam em `data/local-connectors.json` e sessões em `data/whatsapp/<id>`, fora do Git. O conector reinicia após falhas, volta junto com o app e é encerrado ao remover o número.
- IA: `AI_MODEL=auto` escolhe o modelo disponível na conta do provedor; modelos de raciocínio recebem orçamento de resposta maior. Erros do provedor aparecem no log da janela.
- Verificado em Linux: QR Code real do WhatsApp gerado no painel em modo local; reinício e remoção do conector; instalação do zero pelo `local-start.mjs`; resposta da IA contra um servidor que imita o Groq (sem chave real). Testes unitários (8) e de navegador (2) passando.
- Não verificado: execução do `.bat` em Windows real, pareamento com um celular real e chamada real ao Groq. Dependem do computador e da chave do proprietário.
- Limitações deste modo: o painel abre só nesse computador; o computador precisa ficar ligado com a janela aberta; não há controle central de licenças entre empresas.

**0.3.1 — 09/11/2026 — arquivo único mais robusto**

- O usuário relatou que o arquivo baixado não abriu. A causa exata depende de como foi aberto e ainda não foi confirmada.
- O app do arquivo único passou de script de módulo para script clássico no fim da página, que funciona em mais formas de abrir um arquivo local.
- A página mostra "Abrindo o cAssistAI…" enquanto carrega e, se algo falhar, exibe a mensagem de erro na tela em vez de ficar em branco.
- Correção no app (também na versão com servidor): quando o navegador bloqueia o armazenamento local (janela anônima, configurações restritas), o app quebrava ao abrir. Agora ele abre normalmente e só deixa de lembrar a última empresa escolhida (`src/main.jsx`).
- Verificado em Chromium abrindo o arquivo por `file://`, inclusive em pasta com espaços e com armazenamento bloqueado; testes unitários (8) e de navegador (2) passando.

**0.3 — 08/11/2026 — versão em arquivo único**

- Novo `cAssistAI-offline.html`, gerado por `npm run build:offline` a partir de `standalone/`.
- A API do servidor é reproduzida dentro do navegador (`standalone/mock-api.js`), reaproveitando o motor de respostas (`server/engine.mjs`) e a leitura/geração do Excel (`server/workbook.mjs`). Os dados ficam no `localStorage` do navegador.
- Funcionam: criação da conta, empresas, atendentes, simulador, orçamentos e aceite, atendimento humano, importação Excel com revisão/versões e download do modelo e do exemplo.
- Não funcionam nesta versão: conexão real com WhatsApp (o app avisa ao tentar) e IA externa. As senhas são guardadas com hash simples, adequado apenas a demonstração local.
