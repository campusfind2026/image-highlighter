const gallery = document.querySelector(".gallery");
const images = document.querySelectorAll(".gallery img");
const message = document.getElementById("message");

gallery.addEventListener("click", function(event) {

    if (event.target.tagName === "IMG") {

        images.forEach(function(image) {
            image.classList.remove("selected");
        });

        event.target.classList.add("selected");

        message.textContent = "You selected an image!";
    }

});