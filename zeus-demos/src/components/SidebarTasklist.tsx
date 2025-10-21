import { FaPlus } from "react-icons/fa6"
import { useTasklistStore } from "../useAdvanceTodoStore"


const SidebarTasklist = () => {


  const {
    lists,
    workspaces,
    openListModal,
    openWorkspaceModal,
  } = useTasklistStore();






  return (
    <div className="w-[30vh] p-5 text-black bg-gray-50 border-r-5 border-r-gray-100 flex">
      <div className="flex-1 flex-col space-y-10">
        <div>
          <h3 className="font-semibold text-2xl">Lists</h3>
          <div className="p-2 flex flex-col">
            {/* Render Lists */}
            {lists.map((list, index) => (
              <li
              className="p-1 rounded-lg bg-white mb-2 shadow hover:shadow-lg"
              key={index}
              >
                <span>{list.emoji} </span>
                {list.name}
              </li>
            ))}
          </div>

          <button
            onClick={openListModal}
            className="font-bold text-lg flex items-center"
          >
            <FaPlus className="mr-3" />
            List
          </button>
        </div>



        <div>
          <h3 className="font-semibold text-2xl">workspaces</h3>
          <div className="p-2 flex flex-col">
            {/* Render Workspaces */}
            {workspaces.map((workspace, index) => (
              <li
              className="p-1 rounded-lg bg-white mb-2 shadow hover:shadow-lg"
              key={index}
              >
                <span>{workspace.emoji} </span>
                {workspace.name}
              </li>
            ))}
          </div>

          <button
          onClick={openWorkspaceModal}
          className="font-bold text-lg flex items-center"
          >
            <FaPlus className="mr-3" />
            Worksapces
          </button>
        </div>
      </div>
    </div>
  )
}

export default SidebarTasklist