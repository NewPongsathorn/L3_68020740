const count = document.querySelector(".count")
const input = document.querySelector("input")
const studentNo = "70";
input.addEventListener("keyup", () => {
    count.innerHTML = input.value.length
    document.getElementById("studentNo").textContent = studentNo;
})