# Mozões

Um diário de casal para guardar memórias. Esta é uma **versão de demonstração**, feita para o meu portfólio, de um aplicativo que criei para uso pessoal. Foi reconstruída de forma mais simples com **React, TypeScript e Tailwind CSS**.

🔗 **Site no ar:** _(endereço do Vercel, a preencher)_

> O casal e as memórias são fictícios, e as fotos foram geradas por IA.

## O que dá para fazer

- Ver a lista de memórias, com foto, data, título e o começo do relato.
- Abrir uma memória para ler o relato completo e ver a foto.
- Criar uma memória com título, data e relato. Ela entra na lista na ordem das datas.
- Ler, ao entrar, uma explicação sobre o projeto.

**As memórias criadas não são salvas:** ao recarregar a página, a lista volta a ter só os exemplos.

## Tecnologias

- **[React](https://react.dev/)** com **[TypeScript](https://www.typescriptlang.org/)**.
- **[Tailwind CSS v4](https://tailwindcss.com/)** pelo plugin do Vite, com o tema de cores em `src/style.css`.
- **[Vite](https://vite.dev/)** para o servidor de desenvolvimento e o build.
- Fontes Fraunces e Plus Jakarta Sans, instaladas com o [Fontsource](https://fontsource.org/) e incluídas no build.
- Elemento nativo `<dialog>` para as janelas, sem biblioteca de componentes.

## Estrutura

```
src/
├── main.tsx              inicia o React e carrega as fontes
├── App.tsx               a tela do app e a lista de memórias
├── style.css             Tailwind e tema
├── componentes/
│   ├── Topo.tsx            logo e título
│   ├── NovaMemoria.tsx     botão e formulário
│   ├── CartaoMemoria.tsx   uma memória na lista
│   ├── DetalheMemoria.tsx  janela com a memória completa
│   └── ModalSobre.tsx      explicação sobre o projeto
├── dados/
│   └── exemplos.ts         memórias fictícias
├── tipos/
│   └── memoria.ts          formato de uma memória
└── utils/
    └── datas.ts            formatação e data de hoje
public/                     ícones e fotos dos exemplos
```

## Como funciona

- A lista de memórias é um **estado** do `App`. O formulário monta a nova memória e a entrega ao `App` por uma função recebida em `props`.
- Ao clicar em um cartão, o `App` guarda a memória escolhida e mostra o `DetalheMemoria`. Ao fechar, o valor volta a `null`.
- O tipo `Memoria` descreve os campos de cada memória, e o TypeScript confere se eles são usados corretamente.
- As datas são tratadas no horário local, para não aparecerem com um dia de diferença.
- O aviso "Sobre este projeto" usa `sessionStorage` para não reabrir na mesma aba depois de fechado.

## Rodando localmente

Requer [Node.js](https://nodejs.org/) 20.19 ou mais recente na linha 20, ou 22.12 em diante.

```bash
npm install
npm run dev
```

O terminal mostra o endereço do app, normalmente `http://localhost:5173`.

## Build

```bash
npm run build     # verifica os tipos e gera a pasta dist/
npm run preview   # serve a dist/ para conferir o resultado final
```

## Diferenças para o aplicativo original

O original tem login, armazenamento na nuvem, pesquisa, envio de fotos e gravação de áudio. Esta demonstração se concentra na lista, no detalhe e na criação de memórias.

## Possíveis evoluções

- [ ] Apagar memórias
- [ ] Salvar as memórias no navegador
- [ ] Adicionar fotos às memórias criadas
- [ ] Gravar áudio
