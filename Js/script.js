
let sum = document.getElementById("sum");
let sub = document.getElementById("sub");
let mul = document.getElementById("mul");
let div = document.getElementById("div");
let count = document.getElementById("count");

let c = 0;

// Addition
sum.addEventListener("click", () => {
  c += 1;
  count.innerText = c;
});

// Subtraction
sub.addEventListener("click", () => {
  c -= 1;
  count.innerText = c;
});

// Multiplication
mul.addEventListener("click", () => {
  c *= 2;
  count.innerText = c;
});

// Division
div.addEventListener("click", () => {
  c /= 2;
  count.innerText = c;
});
