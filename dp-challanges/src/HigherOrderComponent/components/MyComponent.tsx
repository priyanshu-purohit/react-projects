import type { WrappedComponentProps } from "../access-controlTypes"

// {userName, userPermissions, message}: WrappedComponentProps
const MyComponent = ({userName, userPermissions, message}: WrappedComponentProps) => {
  return (
    <div>
        <h3>{message}</h3>
        <span>Name- {userName}</span>
        <p>Your permissions are- {userPermissions?.join(', ')}</p>
    </div>
  )
}

export default MyComponent