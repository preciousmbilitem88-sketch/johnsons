const btn = document.getElementById("accountBtn");
const dropdown = document.getElementById("dropdown");
btn.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdown.classList.toggle("show");
});
document.addEventListener("click",function(){
    dropdown.classList.remove("show");
});