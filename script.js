// Seleciona todas as imagens da galeria
const images = document.querySelectorAll('.galeria-container img');
let currentImageIndex = 0;

// Função para abrir a imagem em tela cheia
function openImageInFullscreen(index) {
    currentImageIndex = index; // Armazena o índice atual
    const overlay = document.createElement('div');
    overlay.id = 'overlay';

    // Cria a imagem em tela cheia
    const image = document.createElement('img');
    image.src = images[currentImageIndex].src;
    image.classList.add('fullscreen');

    // Botão anterior
    const prevButton = document.createElement('button');
    prevButton.textContent = '◄';
    prevButton.classList.add('prev');
    prevButton.onclick = (event) => {
        event.stopPropagation(); // Impede o clique no overlay de fechar a imagem
        changeImage(currentImageIndex - 1);
    };

    // Botão próximo
    const nextButton = document.createElement('button');
    nextButton.textContent = '►';
    nextButton.classList.add('next');
    nextButton.onclick = (event) => {
        event.stopPropagation(); // Impede o clique no overlay de fechar a imagem
        changeImage(currentImageIndex + 1);
    };

    // Adiciona os elementos ao overlay
    overlay.appendChild(prevButton);
    overlay.appendChild(image);
    overlay.appendChild(nextButton);
    document.body.appendChild(overlay);

    // Fecha o overlay ao clicar fora da imagem
    overlay.onclick = () => document.body.removeChild(overlay);
}

// Função para mudar de imagem
function changeImage(newIndex) {
    if (newIndex < 0) {
        newIndex = images.length - 1; // Volta para a última imagem se estiver na primeira
    } else if (newIndex >= images.length) {
        newIndex = 0; // Volta para a primeira imagem se estiver na última
    }

    // Atualiza a imagem no overlay
    const overlayImage = document.querySelector('#overlay img');
    if (overlayImage) {
        overlayImage.src = images[newIndex].src;
        currentImageIndex = newIndex; // Atualiza o índice atual
    }
}

// Adiciona o evento de clique a todas as imagens
images.forEach((img, index) => {
    img.addEventListener('click', () => openImageInFullscreen(index));
});


document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-list");
  const navLinks = document.querySelectorAll(".nav-link");
  const heroVideo = document.querySelector(".hero-video");

  // Breakpoint sincronizado com o CSS (acima de 768px)
  const desktopQuery = window.matchMedia("(min-width: 769px)");

  /* -----------------------------------------
     1. Controle do Menu Mobile
  ----------------------------------------- */
  function toggleMenu(forceClose = false) {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    const nextState = forceClose ? false : !isExpanded;

    menuToggle.setAttribute("aria-expanded", String(nextState));
    menuToggle.setAttribute(
      "aria-label",
      nextState ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    navMenu.classList.toggle("is-open", nextState);
  }

  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  // Fechar ao clicar em qualquer link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });

  // Fechar ao clicar fora da gaveta
  document.addEventListener("click", (event) => {
    const isClickInsideMenu = navMenu.contains(event.target);
    const isClickOnButton = menuToggle.contains(event.target);

    if (!isClickInsideMenu && !isClickOnButton && navMenu.classList.contains("is-open")) {
      toggleMenu(true);
    }
  });

  // Fechar com a tecla ESC (acessibilidade)
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      toggleMenu(true);
      menuToggle.focus();
    }
  });

  /* -----------------------------------------
     2. Controle de Performance do Vídeo
  ----------------------------------------- */
  function handleMediaState(e) {
    if (!heroVideo) return;

    if (e.matches) {
      // Desktop: injeta o src apenas na primeira vez que entra no modo desktop
      if (!heroVideo.getAttribute("src") && heroVideo.dataset.src) {
        heroVideo.src = heroVideo.dataset.src;
        heroVideo.load();
      }
      heroVideo.play().catch(() => {
        // Ignora bloqueios silenciosos de autoplay caso o usuário tenha economia de energia ativa
      });
    } else {
      // Mobile: pausa imediatamente e fecha o menu caso estivesse aberto
      heroVideo.pause();
      toggleMenu(true);
    }
  }

  // Executa no carregamento inicial e escuta mudanças de viewport
  handleMediaState(desktopQuery);
  desktopQuery.addEventListener("change", handleMediaState);
});

// Executa a section sobre
document.addEventListener("DOMContentLoaded", () => {
  const sliderContainer = document.querySelector(".sobre-hero-slider");
  const heroSlides = document.querySelectorAll(".sobre-hero-slider .hero-slide");

  if (!sliderContainer || heroSlides.length <= 1) return;

  let currentSlide = 0;
  let sliderTimer = null;
  const SLIDE_INTERVAL = 3000; // 3 segundos

  function nextHeroSlide() {
    heroSlides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add("is-active");
  }

  function startHeroSlider() {
    if (!sliderTimer) {
      sliderTimer = setInterval(nextHeroSlide, SLIDE_INTERVAL);
    }
  }

  function stopHeroSlider() {
    clearInterval(sliderTimer);
    sliderTimer = null;
  }

  // Pausa ao passar o cursor sobre a imagem
  sliderContainer.addEventListener("mouseenter", stopHeroSlider);
  sliderContainer.addEventListener("mouseleave", startHeroSlider);

  // Ativa o temporizador apenas quando o carrossel estiver visível na viewport
  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startHeroSlider();
        } else {
          stopHeroSlider();
        }
      });
    },
    { threshold: 0.25 }
  );

  visibilityObserver.observe(sliderContainer);
});