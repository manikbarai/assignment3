/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
if (
  startingSalary > 0 &&
  startingSalary <= 10 ** 6 &&
  experience > 0 &&
  experience <= 50
) {
  var updateSalary = startingSalary * 1.05 ** experience;
  console.log(updateSalary.toFixed(2));
} else {
  console.log("invalid number");
}
