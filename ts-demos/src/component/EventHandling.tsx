

const EventHandling = () => {


    const handleMouseEvent = (e: React.MouseEvent<HTMLDivElement> ) => {
        console.log(e.target);
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        console.log(e.target);
    }

  return (
    <div>
        <div onMouseEnter={handleMouseEvent}>
            Mouse Event Handling 
        </div>
        

        <button onClick={handleClick}>Click</button>

    </div>
  )
}

export default EventHandling