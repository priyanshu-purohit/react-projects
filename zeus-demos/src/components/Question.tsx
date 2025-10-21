import { next } from "slate";
import useQuizeStore from "../useQuizStore"


const Question = () => {

    const {
        questions,
        currentQuestion,
        selectAnswer,
        answers,
        nextQuestion,
        prevQuestion,
        showScore,
        score,
        resetQuiz,
    } = useQuizeStore();


    const question = questions[currentQuestion];
    const currentAnswer = answers[currentQuestion];

    const handleSubmit = () => {
        nextQuestion();
    };


    if (showScore) {
        return (
        <div className="ml-[16rem] p-5 space-y-3">
            <p className="font-semibold text-4xl text-gray-800">Your score is {score} out of {questions.length}✔️</p>
            <button
            onClick={resetQuiz}
            className="p-2 px-3 bg-blue-400 rounded text-white mt-2"
            >
                Reset Quiz
            </button>
        </div>

        )
    };



    return (
        <div className="ml-[16rem] p-5 space-y-3">
            <h3 className="font-semibold text-2xl">{question.question}</h3>

            <div>
                {question.options.map((option, index) => (
                    <div
                        className="text-xl flex items-center space-x-2"
                        key={index}
                    >
                        <input
                            type="radio"
                            name={`question-${currentQuestion}`}
                            checked={currentAnswer === index}
                            onChange={() => selectAnswer(index)}
                        />
                        <span className="text-gray-700">{option}</span>
                    </div>
                ))}
            </div>


            <div className="flex flex-col space-y-2">
                {currentQuestion > 0 && (<button
                    onClick={prevQuestion}
                    className="self-start p-2 px-3 bg-gray-700 rounded text-white"
                >
                    Previous
                </button>)}

                {(currentQuestion < questions.length - 1) && (<button
                    onClick={nextQuestion}
                    className="self-start p-2 px-3 bg-blue-500 rounded text-white"
                >
                    Next
                </button>)}
                {(currentQuestion == questions.length - 1) && (<button
                    onClick={handleSubmit}
                    className="self-start p-2 px-3 bg-green-500 rounded text-white"
                >
                    Submit
                </button>)}
            </div>
        </div>

    )
}

export default Question