import React from 'react'
import { useState } from 'react';
import PopUpComponent from './PopUpComponent';

const UsePortal = () => {
  const [copied, setCopied] = useState(false);
       const [input, setInput] = useState('');
       const handleClick = () => {
              setCopied(true);
              navigator.clipboard.writeText(input).then(() => {

                     setTimeout(() => {
                            setCopied(false);
                     }, 2000)


              })
       }
       return (
              <div>
                     <input type="text" name="input" value={input} onChange={(e) => {
                            setInput(e.target.value)
                     }} />

                     <button onClick={handleClick}>Copy</button>
                     <PopUpComponent copied={ copied }/>
              </div>
       )
}

export default UsePortal