import React, { useState } from 'react'

const Profile = () => {

    const [person, setPerson] = useState({
        name: "",
        age: "",
    });


    const handleChange = e => {
        const {name, value} = e.target;

        setPerson( (preProfile) => ({
            ...preProfile,
            [name] : value
        }))
    }

    return (
        <div>
             
            <div>
                <h2> User Profile </h2>
                <lable> Name :
                    <input type="text" name="name" onChange={handleChange} value={person.name} />
                </lable>
            </div>


            <div>
                <label>
                    Age:
                    <input type = "number" name = "age" value = {person.age} onChange={handleChange}  />
                </label>
            </div>
            
            <h3>Profile information</h3>

            <p>Name: {person.name}</p>
            <p>Age: {person.age}</p>
        </div>

    )
}

export default Profile