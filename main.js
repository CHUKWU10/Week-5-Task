
do {
  console.clear();
  console.log("=== JavaScript Fundamentals Quiz ===");
  console.log("Answer each question by typing A, B, C, or D.\n");

  let score = 0;
  const totalQuestions = 5;
  let wrongAnswers = [];
  let userName = prompt("Enter your name to begin the quiz:");

  console.log(`\nWelcome, ${userName}! Let's test your knowledge of JavaScript.\n`);

  const questions = [
    {
      question: "1. Which keyword is used to declare a variable whose value can change?",
      options: "A. const\nB. let\nC. static\nD. define",
      correct: "B"
    },
    {
      question: "2. Which of the following is a boolean value in JavaScript?",
      options: "A. 10\nB. 'true'\nC. true\nD. '10'",
      correct: "C"
    },
    {
      question: "3. What is the output of: console.log(3 + '3'); ?",
      options: "A. 6\nB. 33\nC. NaN\nD. Error",
      correct: "B"
    },
    {
      question: "4. Which control structure allows you to make a decision in JavaScript?",
      options: "A. loop\nB. if-else statement\nC. variable\nD. operator",
      correct: "B"
    },
    {
      question: "5. The do...while loop will always execute its block at least once. (True/False)",
      options: "A. True\nB. False\nC. Sometimes\nD. None of the above",
      correct: "A"
    }
  ];

  for (let i = 0; i < totalQuestions; i++) {
    const q = questions[i];
    let answer = prompt(`${q.question}\n${q.options}\nYour answer:`);

    if (answer) {
      answer = answer.trim().toUpperCase();
    } else {
      answer = "";
    }

    if (answer === q.correct) {
      console.log(`Question ${i + 1}: Correct ✅\n`);
      score++;
    } else {
      console.log(`Question ${i + 1}: Incorrect ❌\n`);
      wrongAnswers.push({ number: i + 1, correctAnswer: q.correct });
    }
  }

  const percentage = (score / totalQuestions) * 100;

  console.log("=== QUIZ COMPLETED ===");
  console.log(`Student Name: ${userName}`);
  console.log(`Total Questions: ${totalQuestions}`);
  console.log(`Correct Answers: ${score}`);
  console.log(`Score Percentage: ${percentage}%`);

  switch (true) {
    case percentage === 100:
      console.log("Excellent performance! You have mastered the basics of JavaScript.");
      break;
    case percentage >= 70:
      console.log("Good job! You have a solid understanding of JavaScript fundamentals.");
      break;
    case percentage >= 50:
      console.log("Fair attempt. Review the concepts and try again for a better score.");
      break;
    default:
      console.log("Poor performance. More study is required.");
  }

  if (wrongAnswers.length > 0) {
    console.log("\nReview of Incorrect Answers:");
    wrongAnswers.forEach(item => {
      console.log(`- Question ${item.number}: Correct answer is ${item.correctAnswer}`);
    });
  } else {
    console.log("\nOutstanding! All answers are correct. 🎓");
  }

  let retry = prompt("\nWould you like to retake the quiz? (yes/no):").toLowerCase();

} while (retry === "yes");

console.log("\nThank you for participating in the JavaScript Fundamentals Quiz!");
console.log("Developed by: [Your Name]");

