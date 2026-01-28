
function toggleLanguage() {
    const menu = document.getElementById('langMenu');
    menu.classList.toggle('show');
}

window.addEventListener('click', function(e) {
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');

  
    if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
      
        langMenu.classList.remove('show');
    }
});











const movieList = document.getElementById('movieList');
const scrollLeftBtn = document.getElementById('scrollLeft');
const scrollRightBtn = document.getElementById('scrollRight');

function updateButtons() {
    
    const scrollLeft = movieList.scrollLeft;
    const maxScroll = movieList.scrollWidth - movieList.clientWidth;

    if (scrollLeft > 10) {
        scrollLeftBtn.classList.add('show');
    } else {
        scrollLeftBtn.classList.remove('show');
    }
    if (scrollLeft < maxScroll - 10) {
        scrollRightBtn.classList.add('show');
    } else {
        scrollRightBtn.classList.remove('show');
    }
}


scrollLeftBtn.addEventListener('click', () => {
    movieList.scrollBy({ left: -500, behavior: 'smooth' });
});

scrollRightBtn.addEventListener('click', () => {
    movieList.scrollBy({ left: 500, behavior: 'smooth' });
});


movieList.addEventListener('scroll', updateButtons);
window.addEventListener('resize', updateButtons); 
window.addEventListener('load', updateButtons);   









document.addEventListener("DOMContentLoaded", () => {
  const movieList = document.getElementById("movieList");
  const scrollLeftBtn = document.getElementById("scrollLeft");
  const scrollRightBtn = document.getElementById("scrollRight");

  if (!movieList || !scrollLeftBtn || !scrollRightBtn) {
    console.error("Scroll buttons or movie list not found. Check IDs.");
    return;
  }

  function updateButtons() {
    const scrollLeft = movieList.scrollLeft;
    const maxScroll =
      movieList.scrollWidth - movieList.clientWidth;

    scrollLeftBtn.classList.toggle("show", scrollLeft > 5);
    scrollRightBtn.classList.toggle("show", scrollLeft < maxScroll - 5);
  }

  scrollLeftBtn.addEventListener("click", () => {
    movieList.scrollBy({
      left: -movieList.clientWidth,
      behavior: "smooth"
    });
  });

  scrollRightBtn.addEventListener("click", () => {
    movieList.scrollBy({
      left: movieList.clientWidth,
      behavior: "smooth"
    });
  });

  movieList.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);

  setTimeout(updateButtons, 100);
});
