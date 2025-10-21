import Question from "./Question"
import SidebarQuiz from "./SidebarQuiz"


const QuizLayout = () => {
  return (
    <div className="flex h-screen">
        
        <SidebarQuiz />
        
        <div className="flex-1 flex flex-col items-center justify-center">
            <Question />

        </div>
        

    </div>
  )
}

export default QuizLayout