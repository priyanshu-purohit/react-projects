import React, {  useState } from 'react'
import { createContext } from 'react'
//createContext to create the context
//useContext to use the context in another file
//children shows all the component that are children to the UserProvide in the App.jsx file


const UserContext = createContext();


const UserProvider = ({ children}) => {
    const [user, setUser] = useState({name: "John Doe"});
    const updateUser = (newName) =>{
        setUser({ name: newName});
    }

    return (
        <UserContext.Provider value={{ user, updateUser }}>
            {children}  
        </UserContext.Provider>
    )

 
}

export { UserContext, UserProvider}





