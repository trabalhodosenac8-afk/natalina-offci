
closeModal.addEventListener("click", closePhoto);

modal.addEventListener("click", function (event) {

    if (event.target === modal) {
        closePhoto();
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !modal.hidden) {
        closePhoto();
    }

});