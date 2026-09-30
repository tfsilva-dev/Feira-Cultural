# Uma viagem pela Alemanha

Landing page responsiva para uma feira cultural escolar, com foco em celular, conteúdo educativo e quiz rápido sobre a Alemanha.

## Tecnologias

- React
- Vite
- TypeScript
- CSS nativo

## Requisitos

- Node.js 18+
- npm

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

## Build de produção

```bash
npm run build
```

## Publicação

1. Faça o build do projeto com `npm run build`.
2. Publique a pasta `dist` em qualquer hosting estático, como Vercel, Netlify ou GitHub Pages.
3. Depois de publicar, atualize a URL em `src/config/siteConfig.ts` com a URL final de produção.

## Alterando textos e imagens

- Textos e dados do conteúdo ficam em `src/data/`.
- A configuração central do site fica em `src/config/siteConfig.ts`.
- As ilustrações locais ficam em `src/assets/`.
- Ajuste `fairName` e outros dados editáveis conforme a necessidade da feira.

## Configuração editável

No arquivo `src/config/siteConfig.ts`:

```ts
export const siteConfig = {
  schoolName: '',
  className: '',
  teacherName: '',
  fairName: 'Feira Cultural',
  productionUrl: '',
}
```

Os campos vazios não são exibidos na interface.

## Testando em celular

1. Inicie o projeto com `npm run dev`.
2. Abra o terminal e localize a URL do Vite (por exemplo, `http://localhost:5173`).
3. Conecte o celular na mesma rede e abra a URL no navegador.
4. Se necessário, use o modo de dev do Vite e teste a responsividade real do layout.

## Gerando QR Code

Quando a URL final estiver disponível:

1. Abra um gerador de QR Code online ou local.
2. Insira a URL publicada.
3. Salve a imagem para o material impresso.
4. No cartaz, use também uma URL curta como alternativa caso seja necessário.

Texto sugerido para o cartaz:

> Aponte a câmera do celular para o QR Code e faça uma viagem pela Alemanha.

## Pendências

- As imagens atuais são ilustrações locais e podem ser trocadas por fotografias oficiais ou licenciadas conforme o projeto evoluir.
- Campos de escola, turma e professor ficam prontos para preenchimento posterior sem expor dados pessoais.

## Comandos rápidos

```bash
npm install
npm run dev
npm run build
```
