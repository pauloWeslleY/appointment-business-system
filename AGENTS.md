# Instruções do frontend

Estas instruções se aplicam a `appointment-business-system` e seus subdiretórios. Este é o painel administrativo em React, TypeScript e Vite. O backend fica em `../back-end`; o projeto `../front-end` é outro frontend e não deve ser alterado automaticamente junto deste painel.

## Escopo e preservação do trabalho

- Execute o pedido atual do usuário. Não transforme uma análise ou atualização documental em implementação.
- Antes de cada alteração, leia este `AGENTS.md` e os `AGENTS.md` aplicáveis ao diretório. Use as regras lidas como contexto para a implementação e a revisão.
- Antes de editar, confira `git status` e leia os arquivos envolvidos. Preserve alterações concorrentes, inclusive no mesmo arquivo. Não reverta, sobrescreva, faça commit ou descarte trabalho alheio sem solicitação.
- Limite alterações aos arquivos necessários. Não refatore outras features, atualize dependências ou altere configurações por conveniência.
- Não altere `.env`, banco compartilhado, configurações Stripe, publicação ou deploy como efeito colateral de uma mudança de interface.
- Não deixe logs temporários na raiz do projeto. Não acrescente infraestrutura de testes, fixtures ou servidores de demonstração quando não forem necessários ao pedido. Não recrie arquivos auxiliares que o usuário mandou remover.
- Quando trabalhar com checklist, preserve títulos, ordem e texto dos itens. Marque um item composto somente quando todas as suas partes estiverem implementadas e validadas; mantenha evidências detalhadas em documento separado.

## Stack e referências

- Interface: React e Chakra UI, com os componentes e tokens existentes em `src/components` e `src/theme`.
- Rotas: TanStack Router, com arquivos em `src/pages`.
- Dados remotos: TanStack Query; estado local da interface: hooks React. Reutilize Zustand somente onde fizer sentido no padrão existente.
- Formulários: React Hook Form e Zod.
- HTTP: Axios e a infraestrutura existente em `src/shared` e `src/lib/axios-client`.
- Autenticação: Better Auth, pelo client de `src/lib/auth`.
- Leia a camada equivalente de uma feature existente antes de criar outra. Use `src/features/establishment` como referência de organização, conferindo os contratos atuais do backend antes de copiar chamadas antigas.

## Organização das features

O comportamento da funcionalidade fica em `src/features/<feature>`. Use nomes de arquivos e diretórios em kebab-case.

### Hierarquia de composição das telas

A segregação obrigatória é: **route page (`src/pages`) → `feature/pages` → `feature/components`**. Use `src/pages/_app/_authenticated/dashboard/$slug/customers/index.tsx` como referência.

- Todo arquivo de rota em `src/pages` declara o `Route` e o **componente da tela no mesmo arquivo** (`component: CustomersPage`, com `function CustomersPage()` logo abaixo). Não use `component: XPage` importado de `feature/pages`.
- O componente da rota compõe a tela: `Header`, filtros, estados de carregamento/erro/vazio e as seções, obtendo os dados por um hook da feature (ex.: `useCustomersPage`).
- Ao revisar uma tela, identifique a lógica de estado, os valores derivados e as condições de interação ou layout. Quando essa lógica crescer ou acumular variáveis no componente, mova-a para o hook que coordena a tela. Se esse hook já existir, reúna nele os hooks relacionados e exponha os valores de que a interface precisa.
- A rota também concentra `beforeLoad` (permissão), `validateSearch` (schema importado de `feature/schemas`) e `head`.
- `feature/pages` contém blocos de tela (ex.: `customers-table.page.tsx`) que servem para ser chamados dentro do componente da rota; não são telas completas nem são registrados diretamente como `component` de rota.
- `feature/components` contém os componentes visuais usados por `feature/pages` e pelo componente da rota.

### Prop drilling

- Evite ao máximo o prop drilling. Um componente ou bloco de tela recebe no máximo **3 props**. Ultrapassar esse limite é aceitável somente em raras exceções, justificadas na revisão; repassar dados, estados e callbacks entre as camadas da tela não é exceção.
- Não receba por props valores que o componente pode obter sozinho. Filtros, abas, paginação e seções leem e alteram o estado da URL (nuqs e `route.useSearch()`) e os dados remotos (TanStack Query) pelos hooks da feature, como `FilterCustomerStatus`, que não recebe props.
- Cada componente chama o hook do comportamento que consome. O hook da tela (`use<Feature>Page`) expõe somente o que o componente da rota usa diretamente; não concentre nele os dados de todos os filhos para repassá-los.
- Prefira composição com `children` ou slots (`ReactNode`) a fazer um componente intermediário receber dados apenas para encaminhá-los.
- Estado compartilhado que não pertence à URL nem ao cache do TanStack Query deve ser exposto por um hook de contexto da feature, como `use-subscription-workspace-context.ts`, em vez de ser repassado por vários níveis.
- Nunca crie uma constante para agrupar props de um componente. Passe cada prop explicitamente no JSX, sem espalhar um objeto com esse agrupamento. Quando uma prop receber um objeto por contrato, declare o objeto diretamente no valor da prop. O limite de props continua valendo.

### Tamanho e extração de componentes

- Não extraia pequenos trechos de JSX para componentes separados. Mantenha o trecho no componente que o consome.
- Antes de criar um componente, avalie o tamanho do trecho. **Componentes com menos de 25 linhas de código não devem ficar em arquivo próprio: mova o trecho para o componente que o chama.** Isso vale principalmente para botões, ações, wrappers de `Button`, filtros que só repassam props e listas simples.
- Exemplo proibido: `CustomerAppointmentHistoryLoadMore`, um arquivo que apenas chamava novamente `useCustomerAppointmentHistory` e renderizava um `Button` "Carregar mais" dentro de um `Flex`. Esse `Button` deve ficar em `customer-appointment-history.page.tsx`, usando os valores do hook que a página já consome.
- Separe em outro componente somente quando o trecho for extenso, tiver responsabilidade própria ou for reutilizado em mais de um lugar.
- Não crie um componente só para chamar novamente um hook que o componente pai já consome. Use no pai os valores que ele já obteve.

- `components`: componentes visuais da feature.
- `pages`: blocos de tela chamados pelo componente da rota.
- `hooks`: coordenação do comportamento da interface.
- `queries`: query keys, query options, mutations e invalidação de cache.
- `services`: comunicação com a API e adaptação de respostas.
- `schemas`: validação de formulários e contratos externos.
- `types`: contratos TypeScript explícitos.
- `constants`, `utils`, `validations` e `layout`: somente quando houver responsabilidade real correspondente.

Não crie diretórios vazios nem uma arquitetura paralela para uma funcionalidade pequena. Componentes não devem concentrar requisições HTTP, validação, transformação e regras de negócio no mesmo arquivo.

## CLEAN CODE obrigatório — nomenclatura com contexto

**Sempre revise a nomenclatura do código no escopo da tarefa. Nomes sem contexto são proibidos.**

- A regra vale para variáveis, constantes, parâmetros, propriedades, funções (inclusive arrow functions e callbacks), hooks, componentes, tipos e interfaces.
- Use nomes que identifiquem o dado, o recurso ou a ação no ponto de uso. Para booleanos, explicite a condição e seu alvo, como `isLoadingProfessionals`. Para funções, indique a ação e o alvo, como `retryProfessionals`.
- Dê contexto a nomes genéricos ao desestruturar APIs. Use aliases como `isPending: isLoadingProfessionals` e `error: professionalDetailsError`. Nomes curtos são adequados quando o escopo imediato já deixa o significado claro, como `professional` em `professionals.map`.
- Em objetos retornados por hooks, declare valores derivados e callbacks antes do `return` e exponha apenas referências nomeadas com sintaxe abreviada.
- Antes de concluir qualquer alteração de código, leia os nomes no ponto de uso e corrija os que exigem rastrear a implementação para entender seu significado.

### Desestruturação de `useMutation`

**Regra primordial: execute mutations exclusivamente com `mutate`. É proibido usar `mutateAsync`, inclusive em handlers, effects, funções auxiliares e hooks de coordenação.** Trate sucesso, erro e finalização pelos callbacks `onSuccess`, `onError` e `onSettled`, passados nas options da mutation ou na chamada de `mutate`. Não aguarde o resultado com `await` nem encadeie `.then()`/`.catch()` sobre uma mutation.

- Sempre desestruture o retorno de `useMutation` e de hooks que o retornam, como `useSaveEstablishmentSettings`. Não use `const mutation = useMutation(...)` seguido de `mutation.mutate` ou `mutation.isPending`.
- Declare `mutate` primeiro e `isPending` em seguida. Desestruture `error`, `data` ou `reset` somente quando forem usados.
- Nomeie os aliases com a operação e o domínio, sem termos redundantes como `New`, `Mutation` ou `Data`: `mutate: createAppointment`, `isPending: isPendingCreateAppointment`, `error: createAppointmentError`, `reset: resetCreateAppointment`.

```ts
const { mutate: createAppointment, isPending: isPendingCreateAppointment } =
  useMutation(appointmentMutationOptions.create())
```

- Ao compor callbacks, guarde as options em uma constante com operação e domínio, como `createAppointmentMutationOptions`. Chame o callback original antes do novo e dê contexto aos parâmetros, como `createAppointmentError` e `...createAppointmentSuccessParams`.
- Use o alias de `isPending` para bloquear envio duplicado no handler do formulário e para controlar `loading` e `disabled` dos botões.
- Exponha no retorno do hook o mesmo nome do alias, sem renomear dentro do `return`.
- Hooks que apenas encapsulam uma mutation podem retornar `useMutation(...)` diretamente; o consumidor aplica a desestruturação.

## Código e React

- Escreva funções e componentes coesos, com nomes que expressem intenção. Extraia etapas independentes e evite duplicação.
- Todos os `if` devem ter blocos `{}`. Para condições complexas, calcule uma constante com nome descritivo antes do bloco.
- Use tipos precisos. Prefira `unknown` com validação nas fronteiras; não use `any`, casts encadeados ou desativação de regras para esconder incompatibilidades.
- Use imports de tipos conforme o ESLint, mantenha imports ordenados e remova imports sem uso.
- Respeite as regras dos hooks. Não faça efeitos colaterais durante a renderização nem use effects para duplicar estado que pode ser derivado dos dados existentes.
- Não duplique em estado global os dados já gerenciados pelo TanStack Query. Invalide as queries afetadas após mutations e trate respostas atrasadas ao trocar contexto.
- Reutilize componentes e tokens do tema. Preserve responsividade, modo claro/escuro, labels, navegação por teclado e feedback acessível.
- Em `Dialog` e `Drawer`, defina as dimensões pela prop `size` do `Root`. Não sobrescreva `maxW`, `maxH` ou `overflowY` no `Content`.
- Toda operação assíncrona deve apresentar estados de carregamento, erro, vazio e sucesso quando aplicáveis. Evite cliques duplicados durante mutations.
- Para renderizar listas, use sempre o componente `<For>` do Chakra UI v3, com `key` estável em cada item. Reserve `.map()` para transformar dados e derive esses dados fora da renderização da lista.

### Constantes

- Não crie constantes soltas no módulo para valores usados em um único lugar. Use o valor diretamente no ponto de uso, de forma que o nome da prop, do parâmetro ou da variável já dê o contexto.
- Passe objetos literais de configuração diretamente à prop JSX que os recebe, inclusive configurações de estilo, responsividade e animação. Quando uma propriedade depender do estado da tela, calcule o valor no hook e use esse valor dentro do objeto inline.
- Coloque em `feature/constants` somente valores compartilhados por mais de um componente, hook, schema ou arquivo da feature. Valores compartilhados entre features ficam em `src/shared/constants`.
- Quando um valor for reutilizado em mais de um ponto do mesmo componente, avalie antes de criar a constante: crie-a no próprio arquivo somente se a repetição for da mesma regra e a constante, com nome descritivo, deixar a intenção mais clara. Caso contrário, mantenha o valor no ponto de uso.
- Status, tipos e demais valores de negócio continuam vindo das constantes agrupadas do conceito correspondente, mesmo quando usados em um único lugar.

## Rotas, sessão e contratos

- Não edite `src/routeTree.gen.ts` manualmente. Após alterar rotas, execute `npm run routes:generate`.
- Preserve os fluxos de autenticação e navegação existentes. Não substitua guards globais para atender uma única tela sem analisar os demais consumidores.
- Use os métodos, caminhos, payloads e códigos de erro reais do backend. Não invente endpoints nem apresente uma funcionalidade ausente como disponível.
- Preserve o envio de cookies nas chamadas autenticadas. Não exponha tokens, dados de pagamento ou segredos em logs, URLs ou arquivos versionados.
- Trate usuário e organização como parte do escopo do cache. A troca de organização deve invalidar dados incompatíveis e impedir ações com contexto antigo.
- Permissões exibidas no frontend não substituem autorização no backend. Não conceda poderes de operador da plataforma a um papel administrativo da organização por inferência.
- Valide dados externos antes de usá-los. Trate erros de autorização e indisponibilidade sem substituir falhas por sucesso aparente.
- Em assinaturas, o backend é a autoridade para pagamento, acesso, tolerância e período vigente. Retorno do Checkout ou parâmetros da URL não confirmam pagamento.
- Exiba datas com fuso explícito quando isso afetar prazos comerciais. Não altere direitos de acesso com base apenas no relógio do navegador.

## Verificação e entrega

- Siga `.prettierrc` e `eslint.config.js`; não formate o repositório inteiro para uma alteração localizada.
- Execute verificações proporcionais à mudança. Para documentação isolada, revise o conteúdo e o diff; não execute testes financeiros ou builds desnecessários.
- Comandos disponíveis: `npm run routes:generate`, `npm run lint`, `npm run theme:build` e `npm run build`.
- O script atual de `build` executa instalação do Chakra CLI. Para verificar tipos e bundle sem essa instalação, use `npx tsc -b` e `npx vite build`. Gere tipos do tema quando uma alteração no tema exigir isso.
- Use a infraestrutura de testes existente quando disponível. Não instale ferramentas ou adicione dependências sem necessidade concreta para a tarefa.
- Testes de pagamentos devem usar fakes ou ambientes de teste explicitamente autorizados; nunca gerar cobranças ou reembolsos reais para validar a interface.
- Inspeção visual não pode ser declarada concluída com base apenas em compilação ou renderização estática. Respeite recusas de acesso ao navegador e reporte a limitação sem contorná-la.
- Antes de concluir, revise o diff e informe o que mudou, o que foi efetivamente validado e quais pendências continuam abertas. Não declare uma seção inteira concluída por entregar apenas parte dela.
