const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

document
.getElementById("volunteerForm")
.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank You For Registering!");
});