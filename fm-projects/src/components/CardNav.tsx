


interface CardNavProps {
    image: string;
    title: string;
    description: string;
}

const CardNav = ({ image, title, description }: CardNavProps ) => {
  return (
    <div className="w-[15rem] mt-5 shadow-lg rounded flex flex-col">
        <img
        className="rounded-t h-40 object-cover"
        src={image}
        alt={title}
        />
        <div className="flex flex-col space-y-3 p-4">
            <h3 className="font-bold text-xl text-gray-800">My Amazing Card</h3>
            <span className="text-gray-500">{description}</span>
            <button className="self-start border rounded bg-black text-white p-2 px-4">Learn More</button>
        </div>
    </div>
  )
}

export default CardNav