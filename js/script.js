let button = document.querySelector('nav button');
let sidebar = document.querySelector('.sidebar');
let closeBtn = document.querySelector('.sidebar .sidebarHeader button');

function openSidebar() {
    sidebar.classList.add('open');
}

function closeSidebar() {
    sidebar.classList.remove('open');
}

button.addEventListener("click", openSidebar);
closeBtn.addEventListener("click", closeSidebar);

window.addEventListener("keyup", function (event) {
    if (event.key === "Escape") {
        closeSidebar();
    }
});

const popup = document.querySelector(".popup");
const closeBtn = document.querySelector(".close-btn");

window.onload = () => {
  popup.classList.add("show");
};

closeBtn.onclick = () => {
  popup.classList.remove("show");
};