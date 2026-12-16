// bill.js -restaurant bill
const billText = "100"
const bill = Number(billText)
console.log(bill);
const friends = 3;
const remainder = bill % friends;
const eachPays = (bill - remainder) / friends;
console.log("each pays:", eachPays);
console.log("remainder:", remainder);
if (friends % 2 === 0) {
  console.log("friends count is even");
} else {
console.log("friends count is odd");
}
const wallet = 150;
if (wallet >= bill && bill > 0) {
    console.log("enough money");
} else {
    console.log("not enough money");
}
// Number ("ten") returnes NaN (NOt a number),
// because "ten" is a word, not digits, so it can't become a number.
console.log(Number("ten"));