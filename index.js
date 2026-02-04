/*     6) Exam Grader
Grade an exam:
- Enter score (0–100)
- Bonus +3 points for good attendance
- Cap at 100
- Determine grade (A/B/C/D/F)
- Pass if score >= 50
Example: Score=48 + Attendance +3 = 51 → Grade=D → Status: PASS */
let bonus = 0;
let scoreExam = +prompt("Enter score (0–100)");
console.log(`Score Exam ${scoreExam}`);
let havebonus = confirm(" Will he receive 3 bonus points for good attendance?");
if (havebonus) {
  bonus = 3;
  console.log(`bouns ${bonus}`);
}
let totalScore = scoreExam + bonus;
if (totalScore >= 100) {
  totalScore = 100;
  console.log(`Score Exam ${scoreExam} `);
  console.log(`total Score${totalScore} && grade A And Status Pass`);
} else if (totalScore < 100 && totalScore >= 85) {
  console.log(`Score Exam ${scoreExam} `);
  console.log(`total Score${totalScore} && grade A And Status Pass`);
} else if (totalScore < 85 && totalScore >= 75) {
  console.log(`Score Exam ${scoreExam} `);
  console.log(`total Score${totalScore} && grade B And Status Pass`);
} else if (totalScore < 75 && totalScore >= 65) {
  console.log(`Score Exam ${scoreExam} `);
  console.log(`total Score${totalScore} && grade C And Status Pass`);
} else if (totalScore < 65 && totalScore >= 50) {
 console.log(`Score Exam ${scoreExam} `);
    console.log(`total Score${totalScore} && grade D  And Status Pass`);}
     else {
  console.log("Grade: F");
  console.log("Status: FAIL");;
}
