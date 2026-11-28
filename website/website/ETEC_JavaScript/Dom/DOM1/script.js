function Sum1() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let result = num1 + num2;
  document.getElementById("result").value = result;
}
function Sum2() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let result = num1 - num2;
  document.getElementById("result").value = result;
}
function Sum3() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let result = num1 * num2;
  document.getElementById("result").value = result;
}
function Sum4() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let result = num1 / num2;
  document.getElementById("result").value = result;
}
function deleteRow(btn) {
  btn.closest("tr").remove();
}