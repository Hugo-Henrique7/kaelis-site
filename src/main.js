const navtab = document.getElementById("nav_tab");


navtab.addEventListener("click", tabClick);

function tabClick(event){
  if(event.target.tagName !== "BUTTON") return;

  const pageId = event.target.getAttribute("data-page");

  document.querySelectorAll(".page").forEach((section) => {
    section.classList.add("hidden");
    section.classList.remove("block");
  })

  const page = document.getElementById(pageId);
  page.classList.remove("hidden");
  page.classList.add("block");

  document.querySelectorAll("#nav_tab button").forEach((btn) => {
    btn.classList.remove("active-nav");
  })

  event.target.classList.add("active-nav")
}

window.addEventListener('load', function() {
    const container = document.querySelector('.before-after-container');
    const afterImage = document.querySelector('.after-image');
    const sliderLine = document.getElementById('sliderLine');

    let isDragging = false;

    function updateSlider(x) {
        const rect = container.getBoundingClientRect();
        const position = Math.max(0, Math.min(x - rect.left, rect.width));
        const percentage = (position / rect.width) * 100;

        afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
        sliderLine.style.left = `${percentage}%`;
    }

    sliderLine.addEventListener('mousedown', function(e) {
        isDragging = true;
        e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            updateSlider(e.clientX);
        }
    });

    document.addEventListener('mouseup', function() {
        isDragging = false;
    });

    container.addEventListener('click', function(e) {
        if (e.target !== sliderLine && !sliderLine.contains(e.target)) {
            updateSlider(e.clientX);
        }
    });

    sliderLine.addEventListener('touchstart', function(e) {
        isDragging = true;
        e.preventDefault();
    });

    document.addEventListener('touchmove', function(e) {
        if (isDragging) {
            updateSlider(e.touches[0].clientX);
        }
    });

    document.addEventListener("touchend", function(){
      isDragging = false;
    })
});