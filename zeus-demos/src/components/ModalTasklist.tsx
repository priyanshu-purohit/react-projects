import { FaTimes } from "react-icons/fa"
import { useTasklistStore } from "../useAdvanceTodoStore"



const ModalTasklist = () => {

    const {
        isListModalOpen,
        isWorkspaceModalOpen,
        modalName,
        modalEmoji,
        modalType,
        closeListModal,
        closeWorkspaceModal,
        setModalName,
        setModalEmoji, 
        handleSaveModal

    } = useTasklistStore();



    const closeModal = () => {
        if ( isListModalOpen ) {
            closeListModal();
        }
        else {
            closeWorkspaceModal();
        }
    };


    const handleSave = () => {
        if ( modalName !== "" || modalEmoji !== "" ) {
            handleSaveModal();
        }
        closeListModal();
        closeWorkspaceModal();
    };





    return (
        <>
        {
        (isListModalOpen || isWorkspaceModalOpen) && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="w-100 h-70 shadow-lg rounded-xl p-5 bg-white space-y-5">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-2xl">{`Create New ${modalType}`}</h3>
                    <button
                    onClick={closeModal}
                    >
                        <FaTimes className="w-4 h-5" />
                    </button>
                </div>

                <input
                    className="w-full p-2 border border-gray-400 rounded"
                    type="text"
                    placeholder={`Enter ${modalType} name`}
                    value={modalName}
                    onChange={(e) => setModalName(e.target.value)}

                />
                <input
                    className="w-full p-2 border border-gray-400 rounded"
                    type="text"
                    placeholder="Enter emoji (optional)"
                    value={modalEmoji}
                    onChange={(e) => setModalEmoji(e.target.value)}
                />

                <button
                    onClick={handleSave}
                    className="bg-black text-white p-2 px-5 rounded"
                >
                    Save
                </button>
            </div>
        </div>)
        }
        </>
    )
}

export default ModalTasklist