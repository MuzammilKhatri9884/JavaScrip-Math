//Max Value

var maxVal = Math.max(10,52,10,60,41,20,68,41,20);
console.log(maxVal);

//Min Value

var minVal = Math.min(10,52,10,60,41,20,68,41,20);
console.log(minVal);

//Power Value

var powVal = Math.pow(2,3);
console.log(powVal);

//abs (Absolute) Value convert negative to positive

console.log(Math.abs(-5));
console.log(Math.abs(-4));
console.log(Math.abs(5));
console.log(Math.abs(10.54));
console.log(Math.abs(-5.2455));

//sqrt (squire root) Value
console.log(Math.sqrt(81));
console.log(Math.sqrt(53));

//Round the Value above 0.5
console.log(Math.round(2.5));
console.log(Math.round(2.4));

//ceil add +1 to first value will not see 0.5 or 0.4 
console.log(Math.ceil(2.5));
console.log(Math.ceil(2.4));

//Floor will pick first value
console.log(Math.floor(2.5));
console.log(Math.floor(2.4));

//random will show value between 0 to 1 and it's value will not be fixed

console.log(Math.ceil(Math.random()*6));
console.log(Math.ceil(Math.random()*7));

//Q # 1
var Fruit = ["Apple","Mango","Banana","Grapes","Dates"];
var randowIndex = Math.floor(Math.random()* Fruit.length);
console.log(Fruit[randowIndex]);

//Q # 2

var uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var lowercase = "abcdefghijklmnopqrstuvwxyz";
var digital = "012345674986";
var specialChar = "!@#$%&*&%*";
var allChar = uppercase+lowercase+digital+specialChar;
var password = 10;
var newPassword = "";

for(var i = 1; i<= password;i++){
  var randomIndex = Math.floor(Math.random() * allChar.length);
  newPassword = newPassword + allChar[randomIndex];
}
console.log("Your Password is : ",newPassword);