import axios from "axios";
import defaultAvatar from "../assets/avatar.png";
import { useState, useContext } from "react";
import { IoSend } from "react-icons/io5";
import { FiEdit3, FiTrash2, FiMoreHorizontal } from "react-icons/fi";
import { AuthContext } from "../contexts/AuthContext";
import { ToastContext } from "../contexts/ToastContext";
import { useNavigate } from "react-router-dom";
import ModalAddNewPost from "./Modals/ModalAddNewPost";
import ModalDeleteConfirm from "./Modals/ModalDeleteConfirm";
import { PostsContext } from "../contexts/PostsContext";

export default function CardPost() {
  const navigate = useNavigate();
  const { baseUrl, user } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const { posts, deletePost } = useContext(PostsContext);

  const [openModal, setOpenModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [showActions, setShowActions] = useState({});
  const [deleteModal, setDeleteModal] = useState({ open: false, postId: null });
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEditClick = (post) => {
    setEditingPost(post);
    setOpenModal(true);
  };

  const handleDeleteClick = (postId) => {
    setDeleteModal({ open: true, postId });
    setShowActions((prev) => ({
      ...prev,
      [postId]: false,
    }));
  };

  const handleConfirmDelete = () => {
    if (!deleteModal.postId) return;

    setIsDeleting(true);

    axios
      .delete(`${baseUrl}/posts/${deleteModal.postId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(() => {
        showToast("Post deleted successfully!", "success");
        console.log("Deleting post with ID:", deleteModal.postId);
        // حذف من PostsContext العام
        deletePost(deleteModal.postId);
        console.log("Post deleted from PostsContext");
        setDeleteModal({ open: false, postId: null });
      })
      .catch((error) => {
        showToast(
          error.response?.data?.message || "Something went wrong!",
          "error"
        );
        setDeleteModal({ open: false, postId: null });
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModal({ open: false, postId: null });
    }
  };

  const toggleActions = (postId) => {
    setShowActions((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (!posts || posts.length === 0) {
    return (
      <div className="card-elevated max-w-2xl mx-auto p-12 text-center">
        <div className="text-gray-400 text-6xl mb-6">📝</div>
        <h3 className="heading-md text-gray-600 mb-3">No posts yet</h3>
        <p className="text-body text-gray-500">
          Be the first to share something amazing!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post, index) => (
        <article
          key={post.id}
          className="card-hover max-w-2xl mx-auto hover-lift"
        >
          {/* Post Header */}
          <div className="flex items-center justify-between p-6 pb-4">
            <div
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors"
              onClick={() => navigate(`/profile/${post.author?.id}`)}
            >
              <img
                src={post.author?.profile_image || defaultAvatar}
                onError={(e) => (e.currentTarget.src = defaultAvatar)}
                alt={post.author?.username || "User"}
                className="avatar-md border-2 border-gray-200 hover:border-red-300 transition-colors"
              />
              <div>
                <h4 className="text-body font-semibold text-gray-800 hover:text-red-600 transition-colors">
                  {post.author?.username}
                </h4>
              </div>
            </div>

            {/* Action Menu */}
            {user?.id === post.author?.id && (
              <div className="relative">
                <button
                  onClick={() => toggleActions(post.id)}
                  className="btn-icon"
                >
                  <FiMoreHorizontal className="h-4 w-4" />
                </button>

                {showActions[post.id] && (
                  <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10 min-w-[120px]">
                    <button
                      onClick={() => {
                        handleEditClick(post);
                        setShowActions((prev) => ({
                          ...prev,
                          [post.id]: false,
                        }));
                      }}
                      className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-2 transition-colors"
                    >
                      <FiEdit3 className="h-4 w-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => {
                        handleDeleteClick(post.id);
                        setShowActions((prev) => ({
                          ...prev,
                          [post.id]: false,
                        }));
                      }}
                      className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center space-x-2 transition-colors"
                    >
                      <FiTrash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Post Image */}
          <div className="relative overflow-hidden">
            <img
              src={post.image}
              alt="Post cover"
              className="w-full h-80 img-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>

          {/* Post Content */}
          <div className="p-6">
            {post.title && (
              <h2 className="text-3xl font-bold text-gray-900 mt-6 mb-2 relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1 before:w-1 before:h-8 before:bg-red-500 before:rounded">
                {post.title}
              </h2>
            )}

            <p className="text-body text-gray-600 mb-6 leading-relaxed">
              {post.body}
            </p>
          </div>

          {/* Post Footer */}
          <div className="px-6 pb-6">
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button
                onClick={() => navigate(`/comments/${post.id}`)}
                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors group"
              >
                <IoSend className="h-4 w-4 group-hover:scale-110 transition-transform" />
                <span className="text-small font-medium">
                  {post.comments_count || 0} Comments
                </span>
              </button>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex items-center space-x-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag.id}
                      className="badge badge-gray hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      #{tag.name}
                    </span>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{post.tags.length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>
      ))}

      <ModalAddNewPost
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingPost(null);
        }}
        postData={editingPost}
      />

      {/* Delete Confirmation Modal */}
      <ModalDeleteConfirm
        open={deleteModal.open}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone and all comments will be lost."
      />
    </div>
  );
}
