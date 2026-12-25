# Compras por Mapa Comparativo (TOTVS Fluig)

Processo de workflow do Fluig para solicitações de compras diretas do SEBRAE-PE. Cobre a solicitação, a cotação com fornecedores, a comparação das propostas em um mapa de preços, as aprovações e a geração do movimento de compra no TOTVS RM.

## Funcionalidades

- Solicitação de itens com rateio por unidade, projeto e ação, e consulta de saldo orçamentário
- Vínculo da solicitação a um evento e envio de proposta balizadora em anexo
- Aviso e justificativa obrigatória para entregas em menos de 7 dias úteis
- Cotações por fornecedor, com anexos e situação das certidões (CND e FGTS)
- Mapa comparativo por fornecedor ou por item, para escolha da proposta vencedora
- Acréscimo de 20% aos preços de fornecedores sem CNPJ (pessoa física)
- Geração de movimentos e ordens de compra no RM, e da AF (documento enviado ao fornecedor)

## Fluxo do processo

![Diagrama do processo](workflow/.resources/compras_mapa_comparativo.png)

O código do formulário usa o número da atividade para decidir o que exibir e validar:

| Nº | Atividade | Raia | Próximo passo |
|---|---|---|---|
| 4 | Início | Solicitante | Compras UABS |
| 5 | Compras UABS | Assistente UABS | Ajuste, cancelamento, avaliação do gerente ou revisão |
| 12 | Ajuste Solicitação | Solicitante | Volta para Compras UABS ou cancela |
| 18 | Gerente Unidade Avalia Valor | Solicitante | Revisão Jurídico ou cancela |
| 25 | Revisão Jurídico | Analista UABS | Homologação DAF ou ajuste pela UABS |
| 29 | UABS Realiza Ajuste | Assistente UABS | Revisão Jurídico |
| 32 | Homologação DAF | DAF | Gerar Movimento, Análise Jurídica, ajuste ou cancelamento |
| 65 | Gerar Movimento | Assistente UABS | Envio de AF |
| 38 | Envio de AF Fornecedor | Assistente UABS | Aguarda Assinaturas |
| 40 | Aguarda Assinaturas | Assistente UABS | Fim |
| 36 | Análise Jurídica | DAF | Processo de assinaturas de contrato |
| 45 | Inicia Processo de Assinaturas de Contrato | DAF | Fim |

Na abertura de uma nova solicitação, a atividade também pode chegar ao formulário como `0`.

## Estrutura do repositório

```text
datasets/SEBRAE-PE-HOM/                      Dataset de cargos e funções
forms/10795 - Solicitação de Compras Diretas/
  Solicitacao Compras Diretas.html           Página principal do formulário
  events/                                    Eventos de servidor (displayFields, validateForm)
  *.js, style.css                            Scripts e estilos do formulário
workflow/
  diagrams/compras_mapa_comparativo.process  Diagrama do processo
  scripts/                                   Eventos do processo
  .resources/                                Imagem do diagrama e cache do Fluig Studio
```

### Principais scripts do formulário

| Arquivo | Responsabilidade |
|---|---|
| `script.js` | Ponto de entrada; identifica o ambiente e carrega a visão desktop ou mobile |
| `loaders.js` | Carga dos dados conforme a atividade |
| `comportamentos.js` | Exibição das seções e ações de cada atividade; geração da AF |
| `modoView.js` | Formulário em modo de visualização |
| `rateios.js`, `naturezas.js` | Rateio dos itens, saldo orçamentário e naturezas |
| `cotacoes.js`, `certidoes.js` | Entrada de cotações e consulta de certidões |
| `mapaCompras.js` | Mapa comparativo de preços |
| `persistencia.js` | Gravação de itens, cotações e resultado final em JSON |
| `geraMovimento.js` | Geração de movimentos e ordens de compra no RM |
| `uploadv2.js` | Pastas e anexos no GED |
| `validadores.js` | Validações no navegador |
| `zoom.js`, `switchs.js`, `eventos.js` | Campos de busca, chaves de seleção e cadastro de eventos |

Os itens, as cotações e o resultado final ficam em JSON nos campos `conteudoRateios`, `conteudoCotacao` e `conteudoFinal`.

## Dependências

O projeto roda dentro do Fluig e não tem etapa de build. jQuery, Mustache e o Style Guide vêm da própria plataforma; o Font Awesome é carregado de uma CDN.

**Dataset incluído:** `ds_cargos_compras_diretas`, que consulta funcionários e funções no RM pela fonte de dados JDBC `/jdbc/FluigDSRM`.

**Datasets que precisam existir no servidor** (não estão neste repositório):

- **Solicitação e formulários:** `ds_compras_diretas_v1` (dataset deste formulário), `ds_cadastro_eventos`, `ds_coleta_assinaturas`
- **Pessoas:** `ds_retornaPessoa`, `ds_TVEN`
- **Produtos e fornecedores:** `ds_produtos_compras_diretas`, `dsClienteRM2`
- **Orçamento:** `dsUnidade`, `dsProjeto`, `dsAcao`, `dsSaldoOrcamento`, `ds_VW_VALOR_NATUREZA`, `ds_PARAM_NATUREZAS_GESCON`
- **Certidões:** `ds_consulta_certidoes_RM`, `ds_api_gescon_compras_diretas`
- **Movimentos, relatórios e e-mail:** `ds_insere_mov_compras_diretas`, `dsWsReport`, `dsEnvioEmail`

## Implantação

1. Importe o projeto no Eclipse com o plugin TOTVS Fluig Studio e configure o servidor de destino.
2. Confirme que a fonte de dados JDBC e os datasets acima existem no servidor.
3. Exporte o dataset `ds_cargos_compras_diretas`.
4. Exporte o formulário, com `ds_compras_diretas_v1` como nome do dataset.
5. Associe o formulário ao processo, revise os grupos responsáveis pelas atividades, e então exporte e libere o processo.

### Ajustes por ambiente

O projeto está vinculado ao servidor de homologação `SEBRAE-PE-HOM`. Antes de publicar em outro ambiente, revise:

- o código do formulário associado ao processo (`10795` em homologação);
- a pasta raiz dos anexos (`rootFolder`) e o `tenant`, em `script.js`;
- os endereços de servidor fixos no HTML, em `comportamentos.js` e em `startProcess.js`;
- os códigos do RM (coligada, filial, tipo de movimento, caixa e condição de pagamento), em `geraMovimento.js`.

O HTML referencia parte dos scripts em `libs/` e um estilo em `assets/css/`, mas neste repositório os arquivos estão na raiz da pasta do formulário. Confira se esses caminhos funcionam no servidor após a exportação.

## Autor

Jean Varlet
