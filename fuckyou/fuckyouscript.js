console.log("Page HTML:", document.documentElement.outerHTML);

document.addEventListener("click", (event) => {
  if (event.target instanceof Element) {
    console.log(
      "Clicked HTML:",
      event.target.outerHTML,
      "I see you found what I wrote in console!",
    );
  }
});

const button = document.querySelector("#fuck-you-button");
const picturePopup = document.querySelector("#funny-picture-popup");

if (button && picturePopup) {
  const sound = new Audio("dude_fuckyou.wav");
  button.addEventListener("click", () => {
    sound.currentTime = 0;
    sound.play();
    picturePopup.showModal();
  });
}

const likeButton = document.querySelector("#i-like-ya");
const likePopup = document.querySelector("#I-like-ya-popup");

if (likeButton && likePopup) {
  const likeSound = new Audio("heavy_thanks01.wav");
  likeButton.addEventListener("click", () => {
    likeSound.currentTime = 0;
    likeSound.play();
    likePopup.showModal();
  });
}
