//your JS code here. If required.
const openModalButton = document.getElementById("openModal");
const modal = document.getElementById("myModal");
const closeModalButton = document.querySelector(".close-modal");

openModalButton.addEventListener("click", function () {
  modal.style.display = "block";
});

closeModalButton.addEventListener("click", function () {
  modal.style.display = "none";
});

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});