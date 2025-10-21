import { FaPlus } from "react-icons/fa";
import { useTasklistStore } from "../useAdvanceTodoStore"

const MainArea = () => {

    const {
        lists,
        workspaces,
        selectedList,
        selectedWorkspace,
        todoText,
        setSelectedList,
        setSelectedWorkspace,
        setTodoText,
        handleAddTodo
    } = useTasklistStore();



    return (
        <div className="">
            <input
                className="w-full border border-gray-300 p-2 rounded hover:border-gray-400"
                placeholder="Add a new Todo"
                value={todoText}
                name="todotext"
                onChange={(e) => setTodoText(e.target.value)}
            />

            <div className="mt-3 flex space-x-1">
                <select
                    value={selectedList}
                    onChange={(e) => setSelectedList(e.target.value)}
                    className="p-2 px-3 border border-gray-300 rounded hover:border-gray-400"
                >

                    <option  className="p-2 px-3 border border-gray-400 rounded">Select List</option>

                    {lists.map((list, index) => (
                        <option
                            className="p-2 px-3 border border-gray-400 rounded"
                            key={index}
                        >
                            {list.name} {list.emoji}

                        </option>
                    ))}
                </select>


                <select
                    value={selectedWorkspace}
                    onChange={(e) => setSelectedWorkspace(e.target.value)}
                    className="p-2 px-3 border border-gray-300 rounded hover:border-gray-400"
                >
                    <option  className="p-2 px-3 border border-gray-400 rounded">Select Workspace</option>
                    {workspaces.map((workspace, index) => (
                        <option
                            key={index}
                            className="p-2 px-3 border border-gray-400 rounded"
                        >
                            {workspace.name} {workspace.emoji}

                        </option>
                    ))}
                </select>

                <button
                    onClick={handleAddTodo}
                    className="bg-black rounded p-2 px-3 ml-2 text-white hover:shadow-lg flex items-center "
                >
                    <FaPlus className=" mr-2" />
                    Add Todo
                </button>

            </div>

        </div>
    )
}

export default MainArea