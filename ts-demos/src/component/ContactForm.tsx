import { useState } from "react"


interface FormData {
    name: string;
    email: string;
}
const ContactForm = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        
        

        setFormData((prevState) => ({ ...prevState, [name]: value}));

    }

    const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log("Form submitted", formData);
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div>

                <label>Name:

                    <input 
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    />

                </label>

            </div>

            <div>

                <label>Email:

                    <input 
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    />

                </label>

            </div>

            <button type="submit">Submit</button>
            
            
        </form>
    </div>
  )
}

export default ContactForm