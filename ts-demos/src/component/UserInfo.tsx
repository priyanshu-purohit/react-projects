import type React from "react";
import { type Info } from  "./types"

type UserInfoType = {
    user: Info;
}

const UserInfo: React.FC<UserInfoType> = ({ user }) => { //REACT.FC IS USE TO SET THE TYPES OF THE PROPS BUT IT NEEDS REACT TO BE IMPORTED
  return (
    <div>
        <h2>User Information</h2>
        <p>ID: {user.id}</p>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
    </div>
  )
}

export default UserInfo