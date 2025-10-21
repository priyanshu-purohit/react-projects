import { UserContext } from "../UserContext";

import React, { useContext, useState } from 'react'


const UpdateUser = () => {
    const {updateUser} = useContext(UserContext);
    const [newName, setNewname] = useState(''); 

    const handleSubmit = (e) => {
        e.preventDefault();

        if(newName.trim()) {
            updateUser(newName);
            setNewname('');
        }
    }

  return (
    <div>
        <h2>Update User name:</h2>
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            value={newName}
            placeholder="Enter name"
            onChange={(e) => setNewname(e.target.value)}
            />

            <button type="submit">Update</button>
        </form>
    </div>
  )
}

export default UpdateUser