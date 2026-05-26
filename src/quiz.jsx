import {useState} from 'react';

function Quiz(){
    const questions = [
        {
            question: "What is the capital of India?",
            options: ["Delhi","Mumbai","Chennai","Kolkata"],
            answer: "Delhi"
        },
        {
            question: "Which hook is used for state Management?",
            options: ["useEffect","useRef","useState","useMemo"],
            answer: "useState"
        },
        {
            question: "JavaScript is a _____________",
            options: ["Programming","Database","Styling","Markup"],
            answer: "Programming"
        }
    ]

    const [currentQuestion,setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const handleAnswerClick= (option) => {
        if(option === questions[currentQuestion].answer) {
            setScore(score + 1);
        }
        const nextQuestion = currentQuestion+1;
        if(nextQuestion < questions.length){
            setCurrentQuestion(nextQuestion);
        } else {
            setShowResult(true);
        }
    }

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowResult(false);
    }
    return(
        <div>
            <h1>React Quiz App</h1>
            {showResult ? (
                <div>
                    <h2>Quiz Completed</h2>
                    <h3>Your Score: {score}/{questions.length}</h3>
                    <button onClick={restartQuiz}>Restart Quiz</button>
                </div>
            ) : (
                <div>
                    <h2>Question {currentQuestion + 1}/{questions.length}</h2>
                    <p>{questions[currentQuestion].question}</p>
                    {questions[currentQuestion].options.map((option,index)=>(
                        <button key={index} onClick={()=> handleAnswerClick(option)}>
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Quiz;