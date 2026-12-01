# ZFORCE

Site institucional estático e responsivo da ZFORCE, box de treinamento e condicionamento físico de Joinville/SC.

- `index.html`: landing comercial com apresentação, horários, convênios, localização e contato.
- `marca.html`: apresentação institucional da identidade visual e dos arquivos oficiais da marca.
- `script.js`: dados de contato, links e horários.
- `assets/brand/`: logotipos, símbolos e assinaturas oficiais.
- `scripts/check.mjs`: validações obrigatórias do conteúdo do site.

A seção Equipe está temporariamente fora da página inicial.

O site usa HTML, CSS e JavaScript puros, sem dependências de produção, e mantém compatibilidade com `file://` e GitHub Pages.

## Executar localmente

```bash
npm run dev
```

Abra `http://localhost:4173`.

## Verificar

```bash
npm run check
git diff --check
```

## Publicação

Repositório: `https://github.com/zforce-cf/zforce-cf.github.io`

Site: `https://zforce-cf.github.io/`

O GitHub Pages publica automaticamente as alterações enviadas para a branch `main`.
