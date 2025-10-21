import React from 'react'
import { accordionData } from './utils/context'
import Accordian from './components/Accordian'
import Form from './components/Form'
// import HiddenSearchBar from './components/HiddenSearchBar'
// import Testimonial from './components/Testimonial'
// import Counter from './components/Counter'
// import Todo from './components/Todo'
// import Mealsdb from './components/Mealsdb'
// import Calculator from './components/Calculator'
// import ToggleBackgroundColor from './components/ToggleBackgroundColor'

const App = () => {
  return (
    <div>
      {/* <Counter/> */}
      {/* <Todo/> */}
      {/* <Mealsdb /> */}
      {/* <Calculator/> */}
      {/* <ToggleBackgroundColor/> */}
      {/* <HiddenSearchBar/> */}
      {/* <Testimonial/> */}
      {/* <div className='accordian'>
        {accordionData.map(({ title, content }) => (
          <Accordian title={title} content={content}/>
        ))}
      </div> */}

      <Form />
    </div>
  )
}

export default App
