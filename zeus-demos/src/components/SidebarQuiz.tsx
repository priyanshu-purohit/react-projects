import { useState } from "react";
import useQuizeStore from "../useQuizStore";
import { FaCheckCircle } from "react-icons/fa";


const SidebarQuiz = () => {
    const { currentQuestion, questions } = useQuizeStore();
    const [isOpen, setIsOpen] = useState(true);


    return (
        <div className={`fixed top-0 left-0 h-full w-64 p-5 bg-gray-50 shadow-md flex flex-col space-y-8
        ${ isOpen ? "" : "-translate-x-full duration-300"}`}
        onClick={() => setIsOpen(false)}
        >
            <h3 className="font-bold text-3xl">Quiz Progress</h3>

            <div className="space-y-5">
                {questions.map((_, index) => (
                   <div
                   key={index}
                   className="text-2xl flex items-center gap-x-4"
                   >
                        <FaCheckCircle className={`${index <= currentQuestion ? "text-green-500" : "text-gray-500"} `}/>
                        <span className="">Question {index + 1}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SidebarQuiz