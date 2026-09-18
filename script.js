function openMessage() {

    const message = document.getElementById("message");

    message.classList.add("show");

}


function openBook() {

    const book = document.getElementById("book");

    book.classList.add("show");

}


let currentPage = 1;

function nextPage() {

    const image = document.getElementById("bookImage");
    const button = document.querySelector(".next-button");
    const lastMessage = document.getElementById("last-message");

    if (currentPage === 1) {

        image.src = "./images/photo_2026-09-18_21-55-24.jpg";

        currentPage = 2;

        button.style.display = "none";

        lastMessage.style.display = "block";
    }
}


function showFinalMessage() {

    const finalMessage = document.getElementById("final-message");

    finalMessage.style.display = "block";

    finalMessage.scrollIntoView({
        behavior: "smooth"
    });
}