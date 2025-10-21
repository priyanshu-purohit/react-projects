import FormButton from "./FormButton"


const Form = () => {

const formAction = async (formData: any) => {

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const newPost = {
        title: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
    }
    
    console.log(newPost);
}

    
  return (
    <div>
        <form action={formAction}>
            <label htmlFor="name">
                Name: 
                </label>
                <input type="name"  placeholder="Enter your name" id="name" name="name" required/>
            
            <br/>
            <label htmlFor="email">
                Email: 
                <input type="email" placeholder="Enter your email" id="email" name="email" required/>
            </label>
            <br/>
            <label htmlFor="password">
                Password: 
                <input type="password" placeholder="Enter your password" id="password" name="password" required/>
            </label>
            <br/>
            
            <FormButton/>
        </form>
    </div>
  )
}

export default Form