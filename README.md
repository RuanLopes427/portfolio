# Portfólio — Ruan Lopes

Site pessoal de um analista de dados que veio da operação logística. Página única,
estática, sem framework e sem etapa de build: HTML, CSS e JavaScript puros.

**No ar:** https://ruanlopes427.github.io/portfolio/ *(ajuste a URL depois de publicar)*

---

## O que tem aqui

Quatro estudos de caso, do trabalho real e de projetos de estudo:

| Projeto | O que é | Stack |
|---|---|---|
| **Auditoria de frete CT-e** | Pipeline em produção que classifica CT-e de entrada e aponta cobrança indevida de frete CIF | Python · PostgreSQL · SQL · API REST · GitHub Actions · Power BI |
| **Análise logística & supply chain** | Custo de transporte por filial, fornecedor e transportadora | Power BI · DAX |
| **People analytics** | Turnover e risco de saída | Power BI · DAX |
| **Análise comercial de varejo** | Desempenho de vendas | Power BI · DAX |

O código do pipeline de auditoria vive em repositório próprio:
[auditoria-frete-cte](https://github.com/RuanLopes427/auditoria-frete-cte).
Dados da empresa não entram em nenhum dos dois — o que aparece no site é amostra sintética.

---

## Estrutura

```
.
├── index.html                  # a página inteira: conteúdo e marcação
├── assets/
│   ├── css/                    # um arquivo por região da página
│   │   ├── tokens.css          # paleta, tipografia, medidas (claro e escuro)
│   │   ├── base.css            # reset, corpo, utilitários
│   │   ├── topbar.css          # barra fixa
│   │   ├── hero.css            # chamada, metadados, fita de auditoria
│   │   ├── sections.css        # esqueleto das seções + "Agora"
│   │   ├── cases.css           # estudos de caso, diagrama, embeds
│   │   ├── panels.css          # ferramentas, formação, contato, rodapé
│   │   └── motion.css          # animação de entrada e reduced-motion
│   ├── js/                     # um arquivo por comportamento
│   │   ├── theme.js            # botão claro/escuro
│   │   ├── ledger.js           # fita de CT-e do hero
│   │   ├── reveal.js           # revelar ao rolar
│   │   └── cv.js               # download do currículo
│   ├── docs/
│   │   └── Ruan_Lopes_Analista_de_Dados.docx
│   └── favicon.svg
├── .github/workflows/deploy.yml
├── .editorconfig
├── .nojekyll
└── LICENSE
```

**A ordem dos `<link>` no `index.html` é a cascata.** `tokens.css` precisa vir primeiro
e `motion.css` por último; o resto segue a ordem em que as regiões aparecem na página.

---

## Decisões que valem explicação

- **Currículo como arquivo, não como base64.** A versão anterior carregava o `.docx`
  embutido em uma string base64 dentro do HTML — cerca de 40 KB baixados por toda visita,
  inclusive por quem nunca clicava no botão. Agora o arquivo está em `assets/docs/` e só
  é buscado no clique.
- **Tema aplicado antes da primeira pintura.** Um script mínimo no `<head>` lê a
  preferência salva; sem ele, quem usa tema escuro veria um flash branco a cada carregamento.
  O botão em si fica no `theme.js`, com `defer`.
- **CSS dividido por região, não por tipo.** Mexer no hero significa abrir `hero.css`,
  não caçar seletores em um arquivo de 370 linhas.
- **`prefers-reduced-motion` respeitado.** Quem pede menos movimento no sistema não recebe
  a animação de entrada nem a fita rolando.
- **Sem build.** Nada de bundler, nada de `npm install`. O que está no repositório é
  exatamente o que o navegador recebe.

---

## Rodar localmente

Qualquer servidor estático serve. Com Python:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

---

## Publicar no GitHub Pages

O workflow em `.github/workflows/deploy.yml` publica a cada push na `main`.

1. Em **Settings → Pages**, defina **Source: GitHub Actions**.
2. Faça push na `main`.
3. Atualize a URL no topo deste README e as tags `canonical` / `og:url` do `index.html`.

---

## Como editar

| Quero mudar | Onde |
|---|---|
| Texto, projetos, links | `index.html` |
| Cores (claro e escuro) | `assets/css/tokens.css` |
| Currículo | substitua o `.docx` em `assets/docs/` e ajuste `CV_URL` em `assets/js/cv.js` |
| Registros da fita do hero | array `registros` em `assets/js/ledger.js` |

Para adicionar um estudo de caso, copie um `<article class="case reveal">` inteiro
dentro da seção `#trabalho`, troque o `id` e o conteúdo. O CSS já cobre a estrutura.

---

## Licença

Código sob [MIT](LICENSE). Os textos, os projetos descritos e o currículo são de
autoria de Ruan Estevão Barbosa Lopes e não estão cobertos por ela — use o código
à vontade, o conteúdo não.

---

**Contato** · [ruanestevao51@gmail.com](mailto:ruanestevao51@gmail.com) ·
[LinkedIn](https://linkedin.com/in/ruan-lopes-8556573b0) ·
[GitHub](https://github.com/RuanLopes427)
