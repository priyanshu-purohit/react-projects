

const Sidebar = () => {
  return (
    <div className="h-screen w-60 bg-white shadow p-4 space-y-5">

        <h3 className="font-bold text-2xl text-gray-700">Welcome to My Dashboard!</h3>

        <div className="flex flex-col space-y-7">
            <a href="#" className="font-medium text-lg p-2 shadow hover:bg-neutral-200">Home</a>
            <a href="#" className="font-medium text-lg p-2 shadow hover:bg-neutral-200">Settings</a>
            <a href="#" className="font-medium text-lg p-2 shadow hover:bg-neutral-200">profile</a>
        </div>
    </div>
  )
}

export default Sidebar