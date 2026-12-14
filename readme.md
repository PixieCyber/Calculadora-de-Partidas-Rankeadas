<h1 align="center">⚔️ Ranked Quest</h1>

<p align="center">
  <strong>Classificador de Heróis — descubra seu nível, acompanhe sua evolução e conquiste seu lugar no ranking!</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git">
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-8A2BE2?style=for-the-badge" alt="Status: em desenvolvimento">
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-sistema-de-ranks">Ranks</a> •
  <a href="#-como-executar">Como executar</a> •
  <a href="#-estrutura-do-projeto">Estrutura</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

---

## 🏰 Sobre o projeto

**Ranked Quest** é uma aplicação web inspirada nos sistemas de classificação dos jogos competitivos e no universo dos RPGs.

O jogador informa o **nome**, a quantidade de **vitórias** e de **derrotas**. A aplicação calcula o **saldo de vitórias** (`vitórias − derrotas`), descobre o nível correspondente no ranking e exibe a **insígnia** do herói.

Cada classificação tem uma insígnia própria, o que torna a experiência mais visual e imersiva.

> 🎓 Projeto criado como exercício prático de lógica de programação e desenvolvimento web.

## 🖼️ Preview

![alt text](image.png)
![alt text](image-1.png)

## ✨ Funcionalidades

**Já implementado**

- [x] Estrutura da interface com HTML5 semântico.
- [x] Identidade visual temática de RPG.
- [x] Estilização responsiva com CSS3.

**Em andamento**

- [ ] Formulário para inserir nome, vitórias e derrotas.
- [ ] Cálculo automático do saldo de vitórias.
- [ ] Classificação automática do herói.
- [ ] Exibição da insígnia correspondente ao rank.
- [ ] Integração completa com JavaScript.

## 🏆 Sistema de Ranks

A classificação é feita pelo **saldo de vitórias** (`vitórias − derrotas`).

| Saldo de vitórias | Classificação |
| :---------------: | :-----------: |
|      Até 10       |   ⚙️ Ferro    |
|      11 – 20      |   🥉 Bronze   |
|      21 – 50      |   🥈 Prata    |
|      51 – 80      |   🥇 Ouro     |
|      81 – 90      |  💎 Diamante  |
|     91 – 100      |  👑 Lendário  |
|    101 ou mais    |   🔥 Imortal  |

### Exemplo

```js
const vitorias = 60;
const derrotas = 15;
const saldo = vitorias - derrotas; // 45

// 45 está entre 21 e 50 → 🥈 Prata
```

## 🧠 Conceitos de programação praticados

- Variáveis e constantes
- Operadores aritméticos
- Funções e parâmetros
- Estruturas condicionais (`if`, `else if`, `else`)
- Estruturas de repetição (`for`)
- Arrays e objetos
- Manipulação do DOM
- Eventos e formulários
- Template literals

## 📁 Estrutura do projeto

```text
ranked-quest/
│
├── assets/
│   └── ranks/
│       ├── ferro.png
│       ├── bronze.png
│       ├── prata.png
│       ├── ouro.png
│       ├── diamante.png
│       ├── lendario.png
│       └── imortal.png
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/PixieCyber/ranked-quest.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd ranked-quest
   ```

3. Abra o arquivo `index.html` no navegador.

💡 **Dica:** durante o desenvolvimento, use a extensão **Live Server** do Visual Studio Code para recarregar a página automaticamente a cada alteração.

## 🎨 Identidade visual

A interface segue uma estética de RPG medieval com toques de fantasia sombria:

- 🟣 Fundo escuro em tons de roxo
- ✨ Detalhes luminosos e efeitos mágicos
- 🟡 Elementos metálicos e dourados
- 🛡️ Insígnias exclusivas para cada classificação

## 🗺️ Roadmap

- [ ] Validação do formulário (campos vazios e valores negativos)
- [ ] Animação ao revelar o rank
- [ ] Histórico de heróis consultados (`localStorage`)
- [ ] Barra de progresso até o próximo rank
- [ ] Modo claro/escuro

## 📌 Status do projeto

🚧 **Em desenvolvimento** — o Ranked Quest está sendo construído aos poucos, como parte da minha jornada de aprendizado em JavaScript e desenvolvimento web. Novas funcionalidades e melhorias visuais serão adicionadas conforme o projeto evolui.

---

<p align="center">
  Desenvolvido com 💜 e ☕
</p>

<p align="center">
  <strong>Ranked Quest — Sua jornada começa aqui.</strong>
</p>