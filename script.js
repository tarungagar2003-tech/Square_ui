const square = (n) => n * n;

function findSquare() {
  let n = Number(document.getElementById("num").value);
  document.getElementById("result").innerText = square(n);
}
