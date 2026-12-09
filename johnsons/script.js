const btn = document.getElementById("accountBtn");
const dropdown = document.getElementById("dropdown");
btn.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdown.classList.toggle("show");
});
document.addEventListener("click",function(){
    dropdown.classList.remove("show");
});
const form = document.querySelector(".booking-form");
const confirmation = document.getElementById("confirmation");
if (form) {
    form.addEventListener("submit", function (e) {
       e.preventDefault();
       const name = document.getElementById("name").value;
       const date = document.getElementById("date").value;
       const time = document.getElementById("time").value;
       confirmation.textContent = "Thank you " + name + "! Your booking for " + date + " at " + time + " is confirmed.";
       form.reset();
    });
}
const stars = document.querySelectorAll("#stars span");
const supportForm = document.getElementById("supportForm");
const supportConfimation = document.getElementById("supportConfirmation");
let rating = 0;
stars.forEach(function (star) {
    star.addEventListener("click", function () {
        rating = Number(star.dataset.value);
        stars.forEach(function (s) {
            s.classList.toggle("active", Number(s.dataset.value) <=rating);
        });
    });
});
if (supportForm) {
    supportForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("s-name").value;
        supportConfirmation.textContent = "Thank you " + name + "! We have recieved your message. Rating: " + rating + "/5 ";
        supportForm.reset();
        rating = 0;
        stars.forEach(function (s) {
            s.classList.remove("active");
        });
    });
}