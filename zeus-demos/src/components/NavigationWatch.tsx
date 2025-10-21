import { IoBagOutline, IoFilterOutline } from "react-icons/io5"


interface NavigationProps {
  toggleSidebar: () => void;
};

const NavigationWatch = ({ toggleSidebar }: NavigationProps) => {
  return (
    <div className="mt-[2rem] container w-[90%] ml-[5rem] flex justify-between items-center">
        <h3
        onClick={toggleSidebar}
        >
            <IoFilterOutline size={27} />
        </h3>

        <nav>
            <ul className="flex space-x-4">
                <li>Search</li>
                <li>Help</li>
                <li>My Account</li>
            </ul>
        </nav>

        <IoBagOutline size={24} />
    </div>
  )
}

export default NavigationWatch