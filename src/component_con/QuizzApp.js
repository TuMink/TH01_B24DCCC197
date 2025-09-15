import {useState} from "react";
const QuizApp = () => {  
    const questions = [
        {
            question: "Set non-lego Ninjago: Rồng thiêng trỗi dậy ngốn bao xiền?",
            options: ["180000", "800000", "700000"],
            answer: 2, 
        },
        {
            question: "Songoku Figure Bandai giá nhiêu?",
            options: ["1600000", "1300000", "1400000"],
            answer: 2,
        },
        {
            question: "Túi mù lego minifigure là loại nào",
            options: ["ninjago","chima", "nexo knights"],
            answer: 0,
        },
    ];
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    if (index === questions[current].answer) {
      setScore(score + 1);
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div>
        <p>Bạn trả lời đúng {score}/{questions.length} câu.</p>
      </div>
    );
  }

  return (
    <div>
      <h3>{questions[current].question}</h3>
      {questions[current].options.map((opt, i) => (
        <button
          key={i}
          onClick={() => handleAnswer(i)}
          >
          {opt}
        </button>
      ))}
    </div>
  );
}
export default QuizApp;