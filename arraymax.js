const markstudent1 = 86;
const markstudent2 = 87;
const markstudent3 = 91;

function findmax(mark1, mark2, mark3) {
  if (mark1 > mark2 && mark1 > mark3) {
    const result1 = "student 1 will get the price";
    return result1;
  } else if (mark2 > mark3 && mark2 > mark1) {
    const result2 = "Price is only for student 2";
    return result2;
  } else {
    const result3 = "Student 3 will get the price";
    return result3;
  }
}
const result=findmax(markstudent1, markstudent2, markstudent3)
console.log(result)