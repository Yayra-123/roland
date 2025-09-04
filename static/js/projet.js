// changement du Header
window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;
  const header = document.querySelector("header");
  const nav = document.querySelector("nav");
  const block2 = document.querySelector(".block2");


  if (scrollY < 5) {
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



var splide = new Splide('.splide', {
  type   : 'fade',
  rewind : true,
  autoplay: true,
  pagination : false,
  interval: 3000,
});
splide.mount();
