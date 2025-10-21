import React from 'react'
import { FaBeerMugEmpty } from "react-icons/fa6";

const style = { backgroundColor: 'lightblue', padding: "20px", borderRadius: "10px", color: "darkblue" }


const StyledCard = () => {
    return (
        <>   
            <div style={style}>
                <h1>Styling in css- Inline style</h1>
                <ul>
                    <li> This is how we style in inline style.</li>
                </ul>


            </div>

            
            <FaBeerMugEmpty size={30} color="gold" />
            <p> WRAP MULTIPLE ELEMENTS IN A SINGLE  BECAUSE RETURN CAN RETURN ONLY ON HTML TAG AS IT IS DONE WITH THE ICON.</p>
        </>



    )
}

export default StyledCard