if (marks > 75 || marks < 0) {
        return "Invalid marks";
    } else if (marks >= 65 && marks <= 75) {
        return "Grade A";
    } else if (marks >= 55 && marks < 65) {
        return "Grade B";
    } else if (marks >= 45 && marks < 55) {
        return "Grade C";
    } else if (marks >= 35 && marks < 45) {
        return "Grade D";
    } else {
        return "Fail";
    }
// Example usage:
const marks = 62;
console.log(`Marks: ${marks}, Result: ${getGrade(marks)}`);
    