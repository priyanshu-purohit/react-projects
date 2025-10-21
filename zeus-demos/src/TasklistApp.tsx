import MainArea from "./components/MainArea"
import SidebarTasklist from "./components/SidebarTasklist"
import { useTasklistStore } from "./useAdvanceTodoStore";
import { MdMoreVert } from "react-icons/md";
import ModalTasklist from "./components/ModalTasklist";


const TasklistApp = () => {


    const {
    todos,
    editIndex,
    editText,
    dropdownIndex,
    handleEdit,
    handleUpdate,
    handleDropdownClick,
    deleteTodo,
    setEditText,
    setEditIndex,
  } = useTasklistStore();







    return (
        <div className="flex h-screen">
            <SidebarTasklist />
            <div className="flex-1 p-6">
                <MainArea />


                {/* TodoList */}
                <div className="p-8 mt-5">
                    <div className="w-full flex flex-col space-y-2">
                        <h3 className="font-bold text-3xl">Todo List</h3>

                        <ul className="p-2 space-y-3">
                            {todos.map((todo, index) => (
                                editIndex === index ? (
                                    <div key={index} className="flex space-x-4">
                                        <input
                                            type="text"
                                            className="p-2 rounded border border-gray-300"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                        />
                                        <div className="space-x-1">
                                            <button
                                                onClick={() => handleUpdate(index)}
                                                className="bg-green-400 text-white p-2 px-3 rounded-xl hover:bg-green-500"
                                            >
                                                Update
                                            </button>
                                            <button
                                                onClick={() => setEditIndex(null)}
                                                className="bg-gray-400 text-white p-2 px-3 rounded-xl hover:bg-gray-500"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <li className="text-lg text-gray-700 flex items-center" key={index}>
                                        <p className="flex-1">
                                            <strong>{todo.text}</strong> ({todo.list}, {todo.workspace})
                                        </p>
                                        <div
                                            onClick={() => handleDropdownClick(index)}
                                            className="rounded-full"
                                        >
                                            {dropdownIndex === index ? (
                                                <div className="flex flex-col border rounded">
                                                    <button
                                                        onClick={() => handleEdit(index)}
                                                        className="border-b border-gray-400 p-1 hover:bg-gray-300"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => deleteTodo(index)}
                                                        className="border-b border-gray-400 p-1 hover:bg-gray-300"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            ) : (
                                                <MdMoreVert className="w-5 h-5" />
                                            )}
                                        </div>
                                    </li>
                                )
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <ModalTasklist />
        </div>
    )
}

export default TasklistApp