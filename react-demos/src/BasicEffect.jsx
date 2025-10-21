import React, { useEffect, useState } from 'react'
/*The useEffect Hook in React allows functional components to perform "side effects." Side effects are operations that interact with the outside world or have an impact beyond the component's rendering logic. 
[]=	   Runs once on mount
[value]=	Runs on value change
No array=	Runs on every render*/
const BasicEffect = () => {
    const handleClick = () => {
        

            console.log("button clicked");
        
        
    }

    useEffect(() => {
        handleClick();
    },[])

    return (
        <div>
            <button onClick={handleClick}>Click</button>
        </div>
    )
}

export default BasicEffect