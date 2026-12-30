# ZFORCE

Site institucional estático e responsivo da ZFORCE, box de treinamento e condicionamento físico de Joinville/SC.

- `index.html`: landing comercial com apresentação, horários, convênios, localização e contato.
- `marca.html`: apresentação institucional da identidade visual e dos arquivos oficiais da marca.
- `script.js`: dados de contato, links e horários.
- `assets/brand/`: logotipos, símbolos e assinaturas oficiais.
- `scripts/check.mjs`: validações obrigatórias do conteúdo do site.

A seção Equipe está temporariamente fora da página inicial.

O site usa HTML, CSS e JavaScript puros, sem dependências de produção, e mantém compatibilidade com `file://` e GitHub Pages.

## Grade semanal e convênios

Em `siteConfig.schedules`, cada turma tem uma entrada. A grade agrupa as turmas pelo início e exibe todas as modalidades simultâneas. Cross Training mantém 47 turmas. H (#6EDE7A) tem 15 turmas e Funcional (#A583CE), três. Para H, registre apenas o início, como `08:00 — H`.

O botão TotalPass aponta para a [ficha CF ZFORCE (TP3)](https://totalpass.com/br/academias/cf-zforce/).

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
