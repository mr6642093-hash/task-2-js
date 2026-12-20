console.log("1 . Add");
console.log("2 . Subtract");
console.log("3 . Multiply");
console.log("4 . Divide");

function add() {
  var num1 = +prompt("Enter your num1 ?");
  var num2 = +prompt("Enter your num2 ?");
  var result = num1 + num2;
  console.log(num1 + "+" + num2 + "=" + result);
  return result;
}

function subtract() {
  var num1 = +prompt("Enter your num1 ?");
  var num2 = +prompt("Enter your num2 ?");
  var result = num1 - num2;
  console.log(num1 + "-" + num2 + '=' + result);
  return result;
}

function multiply() {
  var num1 = +prompt("Enter your num1 ?");
  var num2 = +prompt("Enter your num2 ?");
  var result = num1 * num2;
  console.log(num1 + "*" + num2 + "=" + result);
  return result;
}

function divide() {
  var num1 = +prompt("Enter your num1 ?");
  var num2 = +prompt("Enter your num2 ?");
  if (num2 !== 0) {
    var result = num1 / num2;
    console.log(num1 + "/" + num2 + "=" +  result);
    return result;
  } else {
    console.log("Error");
    return "Error";
  }
}