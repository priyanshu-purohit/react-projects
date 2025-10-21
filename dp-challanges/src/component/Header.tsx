

const Header = () => {
  return (
    <header className="w-full h-20 p-2 bg-gray-800 flex justify-between items-center">
                <h1 className="font-medium text-xl p-2 bg-neutral-50 rounded-xl shadow">My Dashboard</h1>
           
            <div className="flex items-center">
                <button className="p-2 px-3 bg-white rounded mr-2">
                    My Profile
                </button>
                <button className="p-2 px-3 bg-white rounded mr-2">
                    Log out
                </button>
            </div>
    </header>
  )
}

export default Header