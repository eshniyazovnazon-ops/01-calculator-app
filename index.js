let count = 0;
const number = document.getElementById("number");

document.getElementById("plus").onclick = function () {
    count++;
    number.textContent = count;
};

document.getElementById("minus").onclick = function () {
    count--;
    number.textContent = count;
};

document.getElementById("reset").onclick = function () {
    count = 0;
    number.textContent = count;
};