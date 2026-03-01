<div align="center">
  <img src="docs/nexusquest_banner.png" alt="NexusQuest Banner" width="100%"/>

  <h1>NexusQuest</h1>
  <p>Monorepo Full-Stack RPG Experience (Mobile-First)</p>

  <p>
    <a href="#"><img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"></a>
    <a href="#"><img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="NodeJS"></a>
    <a href="#"><img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma"></a>
    <a href="#"><img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind"></a>
    <a href="#"><img src="https://img.shields.io/badge/Jest_&_Vitest-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Testing"></a>
  </p>
</div>

## 📌 Visão Geral

**NexusQuest** é a joia da coroa do portfólio. Este projeto abrange **todas** as frentes da Engenharia de Software Full-Stack (Senior), desenhado do zero em um Monorepo englobando Backend em Node.js com SQLite (ORM), Frontend React Mobile-First e CI/CD garantido por testes automatizados.

Trata-se de um "Idle RPG Game" adaptado para Mobile, onde você cria batalhas baseadas em RNG contra Goblins, evolui seu herói com curvas matemáticas de Level Up e gerencia moedas premium por uma integração virtualizada com a plataforma de pagamentos Stripe.

## 🚀 Arquitetura & Implementações (Checklist Completo)

### 📱 Frontend Layer (`/frontend`)
- **UI/UX App Like:** Interface `Mobile-First` utilizando Tailwind CSS, garantindo responsividade total (Bottom Navigation Bar padrão PWA).
- **Acessibilidade Absoluta:** Componentes construídos respeitando hierarquia W3C e preenchidos com tags `aria-labels` e compatibilidade para Leitor de Telas.
- **Integração Real-Time:** Chamadas na REST API protegidas por Tokens Bearer via Axios (Simulado com State neste repo para demonstração UI).
- **Automated UI Testing:** Pipeline implementando **Vitest e React Testing Library** para testar as transições de Dano do Hero e navegação entre Telas.

### ⚙️ Backend Layer (`/backend`)
- **API REST Robusta:** Endpoints baseados em API Restful servidos pelo [Express.js](https://expressjs.com/).
- **Database & Modelagem:** Modelagem estrutural implementando relações 1:1 e 1:N entre tabelas `User`, `Hero`, `Monster` e `Transactions` usando **Prisma ORM** e banco atômico SQLite.
- **Avançada Lógica de Negócios:** Curvas exponenciais de requerimento de XP (`Level * 100`) e motor de Batalhas Matemáticas com danos balanceados por fator Randômico (RNG) e mitigação por Defesa e HP.
- **Cyber-Security:**
  - Login criptografado por **Bcrypt**.
  - Sessões autorizadas via rotinas **JWT (JSON Web Tokens)** restritas ao Header HTTP.
  - Mitigação de Header injection através de middleware **Helmet**.
- **External API & Webhooks:** Uma modelagem de serviço terceirizado (*Mock API do Stripe Checkout*) através de assincronismo do Node para aprovar injeção de `Gems` após 1.5 Segundos da chamada.
- **Testes Backend (TDD):** Motor Jest operando Testes Unitários brutos contra as funções de Level Up e cálculos de dano.

### 🔄 DevOps & CI/CD (`/.github`)
O repositório já vem nativo com *Workflows* pre-configurados do GitHub Actions. Ao realizar qualquer *Push* ou *Pull Request* na branch Main, uma máquina virtual Linux paralela irá instalar os pacotes e rodar tanto os Testes Jest do Banco de Dados quanto as suítes Mocks do Vitest do Frontend para evitar código defeituoso.

## ⚙️ Como Iniciar o Projeto Localmente

O repositório está categorizado em um Monorepo. Para rodar ambas as APIs, use terminais divididos:

### 1. Inicializando o Backend (API REST + Banco de Dados)
```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm start
```
*O Backend será ativado em http://localhost:4000*

### 2. Inicializando o App Mobile PWA (Frontend JSX)
```bash
cd frontend
npm install
npm run dev
```
*Abra a porta local e ative as "Dev Tools Mobile" (Chrome / Safari) para uma experiência nativa de Jogo.*

## 👨‍💻 Desenvolvedor
**Gabriel Santana**   | [GitHub](https://github.com/gabsprogrammer)  
*(Este repositório foi criado para demonstrar habilidades avançadas e holísticas de programação ponta-a-ponta, desde design patterns DB até arquitetura mobile UI/UX).*
