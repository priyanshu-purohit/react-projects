import type { CardProps } from "./utils/componentTypes"


const Card = ({ title, content, footer }: CardProps) => {
    return (
        <div className="border w-100 p-2 rounded shadow-2xl flex flex-col">
            <h3 className="text-center font-bold text-2xl">{title}</h3>

            <div className="text-gray-700 mt-4 text-justify">
                {content}

                <footer className="text-center mt-2">
                    {footer}
                </footer>
            </div>


        </div>
    )
}

export default Card