import React, { useState } from 'react'
import "../style.css"
import { FaSearch } from 'react-icons/fa';

const HiddenSearchBar = () => {

    const [showInput, setShowInput] = useState(false);
    const [bgColor, setBgColor] = useState('white');

    const handleClick = (e) => {
        
        setBgColor('black');

        if (e.target.className === 'container'){
            setBgColor('#fff');
            setShowInput(false);
        }
    }

    return (
        <section
            className='container'
            style={{ background: bgColor }}
            onClick={handleClick}
        >
            {
                showInput ? (
                    <input placeholder='search...' name='search' type='text' />
                ) : (
                    <FaSearch onClick={() => setShowInput(true)} />
                )
            }
        </section>
    )
}

export default HiddenSearchBar