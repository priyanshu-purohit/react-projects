import React from 'react'
import { createPortal } from 'react-dom'

const PopUpComponent = ({ copied }) => {
  return createPortal(
    <section>
        {copied && <div style={{ position: 'absolute', bottom: '3rem'}}>Copied to clipboard</div>}
    </section>,
    document.querySelector("#pop-id")
  )
}

export default PopUpComponent 