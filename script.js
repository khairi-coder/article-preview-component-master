const shareBtn = document.querySelector("#share-btn");
const icons = document.querySelector("#icons");
shareBtn.addEventListener("click", function () {
  icons.classList.toggle("hidden");
  icons.classList.toggle("grid");
});
