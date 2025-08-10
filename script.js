var num1 = Number(prompt("Enter a first Number: "));
var num2 = Number(prompt("Enter a second number: "));
var num3 = Number(prompt("Enter a third number: "));

if(num1 > num2 && num1 > num3){
    console.log(num1 + " is the largest number.");
}else if(num2 > num1 && num2 > num3){
    console.log(num2 + " is the largest number.");
}else {
    console.log(num3 + " is the largest number.");
}
