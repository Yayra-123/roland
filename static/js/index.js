
// changement du Header
window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;
  const header = document.querySelector("header");
  const nav = document.querySelector("nav");
  const block2 = document.querySelector(".block2");

  if (!block2) return; // sécurité si block2 n'existe pas

  const block2Top = block2.offsetTop;
  const block2Bottom = block2Top + block2.offsetHeight;

  if (scrollY < 5 || (scrollY >= block2Top && scrollY < block2Bottom)) {
    // Transparent quand on est tout en haut OU dans block2
    header.classList.remove("header-active");
    nav.classList.remove("header-active");
  } else {
    // Actif sinon
    header.classList.add("header-active");
    nav.classList.add("header-active");
  }
});




// bouton ouvert et ferme
const body = document.querySelector("body"),
      links_container =body.querySelector(".links_container"),
      navOpenBtn =body.querySelector(".navOpen-btn"),
      navCloseBtn =links_container.querySelector(".navClose-btn");

if(links_container && navOpenBtn){
    navOpenBtn.addEventListener("click",()=>{
        links_container.classList.add("open");
        body.style.overflowY="hidden";
    })
}
if(links_container && navCloseBtn){
    navCloseBtn.addEventListener("click",()=>{
        links_container.classList.remove("open");
        body.style.overflowY="scroll";
    })
}

// fleche voir plus
const une= document.querySelector('.une')
const deux= document.querySelector('.deux')
const trois= document.querySelector('.trois')
let list =[une,deux,trois]


function delir() {
    setTimeout(() => {
        list[2].classList.remove("allumer")
        list[0].classList.toggle("allumer")
}, 1000);
    setTimeout(() => {
        list[0].classList.toggle("allumer")
        list[1].classList.toggle("allumer")
    }, 2000);
    setTimeout(() => {
        list[1].classList.toggle("allumer")
        list[2].classList.toggle("allumer")
    }, 3000);
}


setInterval(delir, 3000);
// splide.js
var main = new Splide('#main-slider', {
  type       : 'fade',
  heightRatio: 0.5,   // hauteur = 50% de la largeur
  pagination : false,
  arrows     : false,
  cover      : false, // on laisse les images s’adapter

  breakpoints: {
    1024: {
      heightRatio: 0.6,   // un peu plus haut sur tablette
    },
    768: {
      heightRatio: 0.7,   // encore plus haut sur mobile
    },
    480: {
      heightRatio: 0.9,   // presque plein écran sur petits mobiles
      pagination: false,  // tu peux cacher les bullets sur petit écran
    },
  },
});


var thumbnails = new Splide('#thumbnail-slider', {
  rewind       : true,
  isNavigation : true,
  gap          : 10,
  focus        : 'center',
  pagination   : false,
  cover        : true,
  fixedWidth   : 150,   // largeur fixe des miniatures
  height       : 100,   // (optionnel) tu peux aussi fixer la hauteur
  breakpoints: {
    1024: { fixedWidth: 120 }, // tablette
    768 : { fixedWidth: 100 }, // mobile moyen
    480 : { fixedWidth: 80 },  // petit écran
  },
});

main.sync(thumbnails);
main.mount();
thumbnails.mount();


// slider

    document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector('.img_container');
    const images = container.querySelectorAll('.image');
    const dotsContainer = document.querySelector('.carousel_dots');
    const imageCount = images.length;
    let currentIndex = 0;
    let interval;

    // Créer les points
    const dots = [];
    for (let i = 0; i < imageCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            stopAutoSlide();
            goToSlide(i);
            startAutoSlide();
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
    }

    // Met à jour la position du carousel et des points
    function goToSlide(index) {
        currentIndex = index;
        const containerWidth = container.getBoundingClientRect().width;
        const offset = -index * containerWidth;
        images.forEach((img) => {
            img.style.transform = `translateX(${offset}px)`;
        });
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % imageCount;
        goToSlide(currentIndex);
    }

    function startAutoSlide() {
        interval = setInterval(nextSlide, 4000);
    }

    function stopAutoSlide() {
        clearInterval(interval);
    }

    // Gérer le redimensionnement pour que le carousel reste responsive
    window.addEventListener('resize', () => {
        goToSlide(currentIndex);
    });

    // Démarrage automatique
    startAutoSlide();
});
