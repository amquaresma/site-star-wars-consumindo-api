# 🌌 Star Wars Universe Explorer

**Uma landing page imersiva que consome a SWAPI para explorar o vasto universo de Star Wars**  
*Explore personagens, filmes, planetas e muito mais com um design moderno e interativo*

![Status do Projeto](https://img.shields.io/badge/status-em%20produção-green)
![Licença](https://img.shields.io/badge/licença-MIT-blue)
![API Status](https://img.shields.io/badge/SWAPI-pública-yellow)
![Responsivo](https://img.shields.io/badge/responsivo-✓-success)
![Acessibilidade](https://img.shields.io/badge/acessibilidade-WCAG%20compatível-orange)

<div align="center">
  <img src="https://img.shields.io/badge/DEVELOPED_WITH-The_Force-blueviolet" alt="Desenvolvido com a Força">
  <p><em>Que a Força esteja com você enquanto explora este projeto!</em></p>
</div>

## ✨ Demonstração

🌐 **Acesse a aplicação online:** [https://site-star-wars-consumindo-api.vercel.app/](#) *(Adicione o link do Vercel aqui)*


## 🎯 Visão Geral

Uma landing page moderna e totalmente responsiva que consome a **Star Wars API (SWAPI)** para apresentar personagens, filmes, planetas e outras informações da franquia Star Wars. O projeto foi desenvolvido com foco em experiência do usuário, performance e código limpo, sendo ideal para portfólio ou aprendizado de consumo de APIs REST.

## 🚀 Funcionalidades Principais

### 🔍 Busca e Filtragem Avançada
- **Busca inteligente** de personagens por nome
- **Filtro por filmes** - Visualize personagens específicos de cada filme
- **Filtro por espécies** - Organize personagens por tipo (Humano, Droide, Wookiee, etc.)
- **Sistema de paginação** para navegar entre resultados
- - **Sistema de MiniGame** para diversão e aprimoramento do sistema

### 🎭 Visualização de Conteúdo
- **Cards interativos** com preview de personagens
- **Modal de detalhes** com informações completas ao clicar
- **Visualização por categorias** (Personagens, Filmes, Planetas, Naves, Veículos)
- **Galeria de imagens** com assets temáticos

### 💾 Sistema de Personalização
- **Favoritos persistentes** usando `localStorage`
- **Modo escuro/claro** com preferência salva
- **Cache inteligente** para reduzir chamadas à API
- **Histórico de navegação** entre visualizações

### ♿ Acessibilidade
- **Navegação por teclado** completa
- **Contraste ajustável** para melhor legibilidade
- **Textos alternativos** descritivos em todas as imagens
- **ARIA labels** e roles semânticos

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição | Uso no Projeto |
|------------|-----------|----------------|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) | Estrutura semântica | Marcação acessível e SEO-friendly |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) | Estilização moderna | Flexbox/Grid, animações CSS, temas |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) | Lógica e interatividade | Fetch API, manipulação DOM, localStorage |
| ![SWAPI](https://img.shields.io/badge/SWAPI-API-999999?style=flat) | Star Wars API | Fonte de dados principal |
| ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white) | Hospedagem | Deploy e hosting |



## 🔧 Como Executar Localmente

### Opção 1: Abrir Diretamente no Navegador
```bash
# Simplesmente arraste o arquivo index.html para seu navegador
# ou clique com botão direito e "Abrir com" seu navegador preferido
```

### Opção 2: Servidor Local (Recomendado)
```bash
# Com Python 3
python -m http.server 8000
# Acesse: http://localhost:8000

# Com Node.js (http-server)
npx http-server -c-1
# Acesse: http://localhost:8080

# Com Node.js (live-server)
npx live-server --port=3000
# Acesse: http://localhost:3000
```

### Opção 3: Com VSCode Live Server
1. Instale a extensão "Live Server" no VSCode
2. Clique com botão direito no `index.html`
3. Selecione "Open with Live Server"

## 🌐 Como a SWAPI é Consumida

A aplicação utiliza a **Star Wars API (SWAPI)** - uma API pública e gratuita:

### Endpoints Principais Utilizados
```javascript
const SWAPI_ENDPOINTS = {
  PEOPLE: 'https://swapi.dev/api/people/',
  FILMS: 'https://swapi.dev/api/films/',
  PLANETS: 'https://swapi.dev/api/planets/',
  SPECIES: 'https://swapi.dev/api/species/',
  STARSHIPS: 'https://swapi.dev/api/starships/',
  VEHICLES: 'https://swapi.dev/api/vehicles/'
};
```

### Sistema de Cache Implementado
```javascript
// Exemplo de cache em memória
const cache = {
  people: new Map(),
  films: new Map(),
  planets: new Map(),
  
  get(key, category) {
    return this[category]?.get(key);
  },
  
  set(key, value, category) {
    if (!this[category]) this[category] = new Map();
    this[category].set(key, value);
  }
};
```

### Tratamento de Paginação
A SWAPI retorna resultados paginados. Implementamos:
- Carregamento progressivo
- Botões de navegação entre páginas
- Indicador de carregamento
- Tratamento de erros de conexão

## 🎨 Design System

### Paleta de Cores Star Wars
```css
:root {
  --imperial-red: #E23636;
  --rebel-blue: #2E86C1;
  --lightsaber-blue: #40E0D0;
  --lightsaber-green: #00FF00;
  --lightsaber-red: #FF0000;
  --jedi-brown: #8B4513;
  --darth-vader: #000000;
  --stormtrooper: #FFFFFF;
  --death-star: #2C3E50;
  --hoth: #ECF0F1;
  --tatooine: #F39C12;
  --mustafar: #E74C3C;
}
```

### Tipografia Intergaláctica
- **Títulos:** 'Orbitron' (futurista e tecnológica)
- **Corpo do texto:** 'Roboto' (legibilidade excelente)
- **Ênfases:** 'Star Jedi' (para elementos temáticos)


<div align="center">
  
  **Que a Força esteja com você!**
  
  [![Star Wars](https://img.shields.io/badge/May_the_Force_Be_With_You-000?style=for-the-badge&logo=star-wars&logoColor=white)](https://github.com/seu-usuario/star-wars-explorer)
  
  <p>
    <a href="#">
      <img src="https://img.shields.io/badge/🌌_Explore_the_Galaxy-Click_Here-blueviolet" alt="Explore a Galáxia">
    </a>
  </p>
  
  <sub>Este projeto não é afiliado, endossado ou patrocinado pela Lucasfilm Ltd. ou Disney.</sub>
</div>

---
