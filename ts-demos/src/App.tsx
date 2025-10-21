

import User from "./component/User"






/*
USING THE TYPES IN THE PROPS--DIFFERENT WAYS TO ADD TYPES TO THE PROPS
-----------------------------------------
import AdminInfo from "./component/AdminInfo"
import UserInfo from "./component/UserInfo"
import { type Info, type AdminInfoList } from "./component/types"
import Button from "./component/Button"
*/
// import Todo from "./component/Todo"   //USING TYPE IN USESTATES.

// import FocusInput from "./component/FocusInput" //USING USEREF IN REACT
// import ContactForm from "./component/ContactForm" //FORMS
// import EventHandling from "./component/EventHandling"  //SOME EVENT HANDLING
// import Counter from "./component/Counter" //USING USEREDUCER





const App = () => {

/*
  const user: Info = {
    id: 1,
    name: 'John Doe',
    email: 'john@gmail.com',
  }

  const admin: AdminInfoList = {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@gmail.com',
    role: 'admin',
    lastLogin: new Date(),
  }
*/


  return (
    <div>
     
      {/* <Button label={"Click me"} 
      onClick ={() => console.log("clicked")}
      disabled={false}
      />
      <UserInfo user={user}/>
      <AdminInfo admin={admin}/> */}
      {/* <Todo/> */}
      {/* <FocusInput/> */}
      {/* <ContactForm/> */}
      {/* <EventHandling/> */}
      {/* <Counter/> */}








      <User/>

    </div>
  ) 
}

export default App
