/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
if (area > 0 && area <= 10 ** 9) {
  var result = area / 2;
  console.log(result);
} else {
  console.log("invalid numbers");
}

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money > 0 && money <= 10 ** 9) {
  if (money >= 25000) {
    console.log("Laptop");
  } else if (money >= 10000) {
    console.log("Cycle");
  } else {
    console.log("Chocolate ");
  }
} else {
  console.log("invalid numbers");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
if (lastDay > 3 && lastDay <= 30) {
  for (var i = 1; i <= lastDay; i++) {
    if (i % 3 === 0) {
      console.log(i + " - " + "medicine");
    } else {
      console.log(i + " - " + "rest");
    }
  }
} else {
  console.log("Invalid input");
}

/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
if (
  fileName.slice(0, 1) === "#" ||
  fileName.slice(-4) === ".pdf" ||
  fileName.slice(-5) === ".docx"
) {
  console.log("Store");
} else {
  console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here
var email =
  student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(email);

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
