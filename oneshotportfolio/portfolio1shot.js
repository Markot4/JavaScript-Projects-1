/*
 * RESPONSIVE MENU
 */

const mobileMenu = () => {
  let menu = document.querySelector(".header ul");
  let btn = document.querySelector(".header button");

  menu.classList.toggle("active");

  if (menu.classList.contains("active")) {
    btn.innerText = "CLOSE";
  } else {
    btn.innerText = "MENU";
  }
};

/**
 * GALERIJA
 */

let rightBtn = document.querySelector("#right-btn");
let leftBtn = document.querySelector("#left-btn");
let pictures = document.querySelectorAll(".slider-images img");

let imgNum = 0;

// Sakrivamo sve slike
const displayNone = (elements) => {
  elements.forEach((img) => {
    img.style.display = "none";
  });
};

// Pomjeramo slike udesno
const moveRight = () => {
  displayNone(pictures);

  imgNum++;

  if (imgNum === pictures.length) {
    imgNum = 0;
  }

  pictures[imgNum].style.display = "block";
};

// Pomjeramo slike ulijevo
const moveLeft = () => {
  displayNone(pictures);

  imgNum--;

  if (imgNum === -1) {
    imgNum = pictures.length - 1;
  }

  pictures[imgNum].style.display = "block";
};

// Event listeneri za strelice
leftBtn.addEventListener("click", moveLeft);
rightBtn.addEventListener("click", moveRight);

/**
 * PORTFOLIO
 */

const portfolioSort = (button) => {
  let category = button.getAttribute("data-category");

  let portfolioItems = document.querySelectorAll(".portfolio-single-item");

  portfolioItems.forEach((item) => {
    let itemCategories = item
      .getAttribute("data-category")
      .split(",")
      .map((category) => category.trim());

    if (category === "sve" || itemCategories.includes(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
};

/**
 * OTVARAMO MODAL
 */

const openModal = () => {
  let modalWindow = document.querySelector(".popup-modal");
  let overlay = document.querySelector(".overlay");

  modalWindow.style.display = "block";
  overlay.style.display = "block";
};

/**
 * ZATVARAMO MODAL
 */

const closeModal = () => {
  let modalWindow = document.querySelector(".popup-modal");
  let overlay = document.querySelector(".overlay");

  modalWindow.style.display = "none";
  overlay.style.display = "none";
};
