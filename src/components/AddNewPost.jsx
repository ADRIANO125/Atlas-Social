import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import ModalAddNewPost from "./Modals/ModalAddNewPost";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

function AddNewPost() {
  const [openModal, setOpenModal] = useState(false);
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          onClick={() => setOpenModal(true)}
          className="group relative bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <div className="w-16 h-16 flex items-center justify-center">
            <FiPlus className="h-8 w-8 group-hover:rotate-90 transition-transform duration-300" />
          </div>

          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            Create new post
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-800 border-t-2 border-t-transparent border-b-2 border-b-transparent" />
          </div>
        </button>
      </div>

      {/* Modal */}
      <ModalAddNewPost open={openModal} onClose={() => setOpenModal(false)} />
    </>
  );
}

export default AddNewPost;
