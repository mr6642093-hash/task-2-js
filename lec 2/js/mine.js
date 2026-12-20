var Products = [
  "Vivo y29",
  "Samsong 26",
  "Iphone 17",
  "Oppo A78",
  "Samsong 25",
];
var prices = [17000, 30000, 120000, 18000, 26000];
function Show_Products() {
  console.clear();
  Products.forEach((phone, index) => {
    console.log(index + 1 + ". " + phone + " price: " + prices[index]);
  });
}
function Add_Products() {
  var Added_Products = prompt("Enter your name phone ");
  var Added_prices = +prompt("Enter your price phone ");
  Products.push(Added_Products);
  prices.push(Added_prices);
  Show_Products();
}
function Update_Products() {
  var NumProducts = +prompt("Enter your Number Product ");
  var Updated_Products = prompt("Enter your Naw Product ");
  var Updated_prices = prompt("Enter your Naw price ");
  Products.splice(NumProducts - 1, 1, Updated_Products);
  prices.splice(NumProducts - 1, 1, Updated_prices);
  Show_Products();
}
function Delete_Products() {
  var NumProducts = +prompt("Enter your Number Product ");
  Products.splice(NumProducts - 1, 1);
  prices.splice(NumProducts - 1, 1);
  Show_Products();
}
