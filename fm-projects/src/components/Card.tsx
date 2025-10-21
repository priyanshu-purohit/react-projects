

const Cards = ({ card, index } : { card: string, index: number }) => {
  return (
    <div
    key={index}
    className="relative w-100 h-100 overflow-hidden"
    >
      <div
      style={{
        backgroundImage: `url(${card})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="absolute inset-0 z-0 hover:opacity-50 transition-opacity"
      >
      </div>
    </div>
  )
}

export default Cards