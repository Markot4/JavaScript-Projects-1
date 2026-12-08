const url = chrome.runtime.getURL("images/maxpayne_logo.png");

function swapLogo() {
  let old = document.querySelector(
    'img.lnXpd, svg.lnXpd, img[alt="Google"], svg[aria-label="Google"], [role="img"][aria-label="Google"]',
  );
  if (!old) return;

  // if it's inside a <picture>, replace the whole thing
  const pic = old.closest("picture");
  if (pic) old = pic;

  const img = document.createElement("img");
  img.src = url;
  img.alt = "Max Payne";
  img.dataset.maxSwapped = "1";
  img.style.cssText =
    "height:92px; width:auto; max-width:100%; object-fit:contain;";
  old.replaceWith(img);
}

swapLogo();
new MutationObserver(swapLogo).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
