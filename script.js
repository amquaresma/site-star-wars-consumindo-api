document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const navLinks = document.querySelectorAll('header nav a');
    const exploreBtn = document.getElementById('explore-btn');
    const personagemBtn = document.getElementById('personagem-btn');
    const personagemImgBtn = document.getElementById('personagem-img-btn');
    const voltarBtn = document.getElementById('voltar-btn');
    const card = document.getElementById('card');
    const personagemInfo = document.getElementById('personagem-info');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const slides = document.getElementById('slides');
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const player = document.getElementById('player');
    const obstacle = document.getElementById('obstacle');
    const scoreCounter = document.getElementById('score-counter');
    const finalScore = document.getElementById('final-score');
    const gameOver = document.getElementById('game-over');
    const jogoArea = document.getElementById('jogo-area');
    const textCrawl = document.querySelector('.text-crawl');

    
    let currentSlide = 0;
    let isGameActive = false;
    let score = 0;
    let scoreInterval = null;
    let collisionCheckInterval = null;
    let currentCharacter = null;
    let obstacleSpeed = 2; // Velocidade normal de 2s
    const totalSlides = document.querySelectorAll('.slide').length;

 
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            window.scrollTo({
                top: section.offsetTop,
                behavior: 'smooth'
            });
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            scrollToSection(sectionId);
        });
    });

    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            scrollToSection('personagens');
        });
    }

  
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop - 150 && scrollPosition < sectionTop + sectionHeight - 150) {
                const sectionId = section.getAttribute('id');
                
               
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                
                const activeLink = document.querySelector(`header nav a[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    });

    //Personagens 
   
    function translateEyeColor(color) {
        const eyeColors = {
            "blue": "Azul",
            "yellow": "Amarelo",
            "red": "Vermelho",
            "brown": "Castanho",
            "green": "Verde",
            "orange": "Laranja",
            "black": "Preto",
            "white": "Branco",
            "hazel": "Avelã",
            "unknown": "Desconhecida"
        };
        
        return eyeColors[color.toLowerCase()] || color;
    }

    function translateGender(gender) {
        const genders = {
            "male": "Masculino",
            "female": "Feminino",
            "n/a": "Não se aplica",
            "none": "Nenhum",
            "hermaphrodite": "Hermafrodita",
            "unknown": "Desconhecido"
        };
        
        return genders[gender.toLowerCase()] || gender;
    }
    async function fetchRandomCharacter() {
        const randomId = Math.floor(Math.random() * 83) + 1;
        
        try {
            const response = await fetch(`https://swapi.dev/api/people/${randomId}`);
            
            if (!response.ok) {
                if (response.status === 404) {
                    return fetchRandomCharacter();
                }
                throw new Error('Erro na conexão com a API');
            }
            
            return response.json();
            
        } catch (error) {
            console.error('Erro ao buscar personagem:', error);
            throw error;
        }
    }
    async function getCharacterImage(characterName) {
        try {
            const formattedName = characterName.toLowerCase().replace(/ /g, '-');
            
            //  buscar na  API (baseado no nome)
            return `https://starwars-visualguide.com/assets/img/characters/${findCharacterId(characterName)}.jpg`;
            
        } catch (error) {
            console.error('Erro ao buscar imagem:', error);
            return 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Star_Wars_Logo.svg/694px-Star_Wars_Logo.svg.png';
        }
    }

    //  encontrar o ID do personagem API de imagens
    function findCharacterId(name) {
        const characterIds = {
            'luke skywalker': 1,
            'c-3po': 2,
            'r2-d2': 3,
            'darth vader': 4,
            'leia organa': 5,
            'owen lars': 6,
            'beru whitesun lars': 7,
            'r5-d4': 8,
            'biggs darklighter': 9,
            'obi-wan kenobi': 10,
            'anakin skywalker': 11,
            'wilhuff tarkin': 12,
            'chewbacca': 13,
            'han solo': 14,
            'greedo': 15,
            'jabba desilijic tiure': 16,
            'wedge antilles': 18,
            'jek tono porkins': 19,
            'yoda': 20,
            'palpatine': 21,
            'boba fett': 22,
            'ig-88': 23,
            'bossk': 24,
            'lando calrissian': 25,
            'lobot': 26,
            'ackbar': 27,
            'mon mothma': 28,
            'arvel crynyd': 29,
            'wicket systri warrick': 30,
            'nien nunb': 31,
            'qui-gon jinn': 32,
            'padmé amidala': 35,
            'jar jar binks': 36,
            'roos tarpals': 37,
            'sebulba': 41,
            'darth maul': 44,
            'ayla secura': 46,
            'mace windu': 51,
            'ki-adi-mundi': 52,
            'kit fisto': 53,
            'shaak ti': 78
        };
        
        const lowercaseName = name.toLowerCase();
        return characterIds[lowercaseName] || Math.floor(Math.random() * 83) + 1;
    }

    function translatePlanet(planetUrl) {
        if (!planetUrl) return "Desconhecido";
        
        const planetTranslations = {
            "https://swapi.dev/api/planets/1/": "Tatooine",
            "https://swapi.dev/api/planets/2/": "Alderaan",
            "https://swapi.dev/api/planets/3/": "Yavin IV",
            "https://swapi.dev/api/planets/4/": "Hoth",
            "https://swapi.dev/api/planets/5/": "Dagobah",
            "https://swapi.dev/api/planets/6/": "Bespin",
            "https://swapi.dev/api/planets/7/": "Endor",
            "https://swapi.dev/api/planets/8/": "Naboo",
            "https://swapi.dev/api/planets/9/": "Coruscant",
            "https://swapi.dev/api/planets/10/": "Kamino",
            "https://swapi.dev/api/planets/11/": "Geonosis",
            "https://swapi.dev/api/planets/12/": "Utapau",
            "https://swapi.dev/api/planets/13/": "Mustafar",
            "https://swapi.dev/api/planets/14/": "Kashyyyk",
            "https://swapi.dev/api/planets/15/": "Polis Massa",
            "https://swapi.dev/api/planets/16/": "Mygeeto"
        };
        
        return planetTranslations[planetUrl] || "Planeta Distante";
    }

    if (personagemBtn) {
        personagemBtn.addEventListener('click', async function() {
            personagemBtn.disabled = true;
            personagemBtn.textContent = 'Carregando...';
            
            try {
                const character = await fetchRandomCharacter();
                currentCharacter = character;
                
                // HTML para exibir dados do personagem
                let infoHTML = `
                    <h3>${character.name}</h3>
                    <div class="personagem-propriedade">
                        <span>Altura:</span>
                        <span>${character.height === "unknown" ? "Desconhecida" : `${character.height} cm`}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Peso:</span>
                        <span>${character.mass === "unknown" ? "Desconhecido" : `${character.mass} kg`}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Gênero:</span>
                        <span>${translateGender(character.gender)}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Cor dos olhos:</span>
                        <span>${translateEyeColor(character.eye_color)}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Planeta natal:</span>
                        <span>${translatePlanet(character.homeworld)}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Nascimento:</span>
                        <span>${character.birth_year === "unknown" ? "Desconhecido" : character.birth_year}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Filmes:</span>
                        <span>${character.films.length} filme(s)</span>
                    </div>
                `;
                
                personagemInfo.innerHTML = infoHTML;
                card.classList.add('flipped');
                
            } catch (err) {
                // Exibir mensagem de erro
                personagemInfo.innerHTML = `
                    <h3 class="error-message">Erro!</h3>
                    <p class="error-message">Não foi possível carregar os dados do personagem</p>
                `;
                card.classList.add('flipped');
                
            } finally {
                personagemBtn.disabled = false;
                personagemBtn.textContent = 'Descobrir Personagem';
            }
        });
    }
    if (personagemImgBtn) {
        personagemImgBtn.addEventListener('click', async function() {
            personagemImgBtn.disabled = true;
            personagemImgBtn.textContent = 'Carregando...';
            
            try {
                if (!currentCharacter) {
                    currentCharacter = await fetchRandomCharacter();
                }
                
                const imageUrl = await getCharacterImage(currentCharacter.name);
                
                let infoHTML = `
                    <h3>${currentCharacter.name}</h3>
                    <div class="personagem-img" style="background-image: url('${imageUrl}')"></div>
                    <div class="personagem-propriedade">
                        <span>Altura:</span>
                        <span>${currentCharacter.height === "unknown" ? "Desconhecida" : `${currentCharacter.height} cm`}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Peso:</span>
                        <span>${currentCharacter.mass === "unknown" ? "Desconhecido" : `${currentCharacter.mass} kg`}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Gênero:</span>
                        <span>${translateGender(currentCharacter.gender)}</span>
                    </div>
                    <div class="personagem-propriedade">
                        <span>Cor dos olhos:</span>
                        <span>${translateEyeColor(currentCharacter.eye_color)}</span>
                    </div>
                `;
                
                personagemInfo.innerHTML = infoHTML;
                card.classList.add('flipped');
                
            } catch (err) {
                personagemInfo.innerHTML = `
                    <h3 class="error-message">Erro!</h3>
                    <p class="error-message">Não foi possível carregar a imagem do personagem</p>
                `;
                card.classList.add('flipped');
            } finally {
                personagemImgBtn.disabled = false;
                personagemImgBtn.textContent = 'Ver Imagem';
            }
        });
    }
    if (voltarBtn) {
        voltarBtn.addEventListener('click', function() {
            card.classList.remove('flipped');
        });
    }

    //Seção Galeria 
    
    function updateSlidePosition() {
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlidePosition();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlidePosition();
        });
    }
    const startAutoPlay = function() {
        return setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlidePosition();
        }, 5000);
    };

    let autoPlayInterval = startAutoPlay();

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = startAutoPlay();
        });

        nextBtn.addEventListener('click', function() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = startAutoPlay();
        });
    }

    // joguin 
    // Verificar colisão entre jogador e obstáculo
    function checkCollision(player, obstacle) {
        const playerRect = player.getBoundingClientRect();
        const obstacleRect = obstacle.getBoundingClientRect();
        
        return (
            obstacleRect.left < playerRect.right - 10 &&
            obstacleRect.right > playerRect.left + 10 &&
            obstacleRect.top < playerRect.bottom - 5 &&
            obstacleRect.bottom > playerRect.top + 5
        );
    }

    function handleJump(player) {
        if (!player.classList.contains('jump')) {
            player.classList.add('jump');
            
            setTimeout(() => {
                player.classList.remove('jump');
            }, 1000); // 1000ms para pulo mais lento
        }
    }
    function updateObstacleSpeed() {
        obstacle.classList.remove('obstacle-faster', 'obstacle-even-faster', 'obstacle-fastest');
        
        if (score >= 20) {
            obstacle.classList.add('obstacle-fastest');
        } else if (score >= 15) {
            obstacle.classList.add('obstacle-even-faster');
        } else if (score >= 5) {
            obstacle.classList.add('obstacle-faster');
        }
    }

    // Iniciar jogo
    function startGame() {
        if (isGameActive) return;
        
        score = 0;
        scoreCounter.textContent = '0';
        isGameActive = true;
        gameOver.style.display = 'none';
        
        // Iniciar animação do obstáculo
        if (obstacle) {
            obstacle.style.right = '-80px';
            obstacle.classList.add('obstacle-animation');
        }
        
        // Iniciar contador de pontuação
        scoreInterval = setInterval(() => {
            score++;
            scoreCounter.textContent = score;
            if (score % 5 === 0) {
                updateObstacleSpeed();
            }
        }, 1000);
        
        collisionCheckInterval = setInterval(() => {
            if (player && obstacle) {
                if (checkCollision(player, obstacle)) {
                    endGame();
                }
            }
        }, 10);
        
        // Esconder botão de início
        if (startBtn) {
            startBtn.style.display = 'none';
        }
    }
    function endGame() {
        isGameActive = false;
        
        // Atualizar pontuação final
        finalScore.textContent = score;
        if (scoreInterval) {
            clearInterval(scoreInterval);
            scoreInterval = null;
        }
        
        if (collisionCheckInterval) {
            clearInterval(collisionCheckInterval);
            collisionCheckInterval = null;
        }
        
        if (obstacle) {
            obstacle.classList.remove('obstacle-animation', 'obstacle-faster', 'obstacle-even-faster', 'obstacle-fastest');
        }
        
        // Mostrar tela de game over
        gameOver.style.display = 'flex';
    }

    function restartGame() {
        gameOver.style.display = 'none';
        startGame();
    }

    if (startBtn) {
        startBtn.addEventListener('click', startGame);
    }

    
    if (restartBtn) {
        restartBtn.addEventListener('click', restartGame);
    }

    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            if (isGameActive && player) {
                handleJump(player);
            } else if (!isGameActive && gameOver.style.display !== 'flex') {
                startGame();
            }
        }
    });
    
    if (jogoArea) {
        jogoArea.addEventListener('touchstart', function() {
            if (isGameActive && player) {
                handleJump(player);
            } else if (!isGameActive && gameOver.style.display !== 'flex') {
                startGame();
            }
        });
    }
});