import React, { useEffect, useState, useContext } from "react";
import DefaultImageProfile from "../assets/avatar.png";
import { AuthContext } from "../contexts/AuthContext";
import axios from "axios";
import {
  FaRegCommentDots,
  FaRegNewspaper,
  FaArrowLeft,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";
import { FiEdit3, FiTrash2, FiMoreHorizontal } from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import { IoSend } from "react-icons/io5";
import { ToastContext } from "../contexts/ToastContext";
import { PostsContext } from "../contexts/PostsContext";
import ModalAddNewPost from "../components/Modals/ModalAddNewPost";
import ModalDeleteConfirm from "../components/Modals/ModalDeleteConfirm";

function Profile() {
  const [userProfile, setUserProfile] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, baseUrl } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const { deletePost } = useContext(PostsContext);
  const { userId } = useParams();
  const navigate = useNavigate();

  // تحديد معرف المستخدم المراد عرض بروفايله
  const targetUserId = userId || user?.id;

  // حالات للتحكم في نموذج التعديل
  const [openModal, setOpenModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  // حالات للتحكم في نموذج الحذف
  const [deleteModal, setDeleteModal] = useState({ open: false, postId: null });
  const [isDeleting, setIsDeleting] = useState(false);

  // دالة لتحديث البوست بعد التعديل
  const handlePostUpdate = (updatedPost) => {
    setUserPosts((prevPosts) =>
      prevPosts.map((post) => (post.id === updatedPost.id ? updatedPost : post))
    );
  };

  // دالة لحذف البوست بدون إعادة تحميل
  const handlePostDelete = (deletedPostId) => {
    setUserPosts((prevPosts) =>
      prevPosts.filter((post) => post.id !== deletedPostId)
    );
  };

  // دالة لفتح نموذج التعديل
  const handleEditClick = (post) => {
    setEditingPost(post);
    setOpenModal(true);
  };

  // دوال التحكم في حذف المنشورات
  const handleDeleteClick = (postId) => {
    setDeleteModal({ open: true, postId });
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
        // حذف من state المحلي للبروفايل
        handlePostDelete(deleteModal.postId);
        console.log("Post deleted from both contexts");
      })
      .catch((error) => {
        showToast(
          error.response?.data?.message || "Something went wrong!",
          "error"
        );
      })
      .finally(() => {
        setIsDeleting(false);
        setDeleteModal({ open: false, postId: null });
      });
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModal({ open: false, postId: null });
    }
  };

  useEffect(() => {
    if (targetUserId) {
      setLoading(true);

      // جلب بيانات المستخدم
      const fetchUserProfile = axios.get(`${baseUrl}/users/${targetUserId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      // جلب جميع البوستات ثم فلترتها حسب المستخدم
      const fetchAllPosts = axios.get(`${baseUrl}/posts`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      Promise.all([fetchUserProfile, fetchAllPosts])
        .then(([profileResponse, postsResponse]) => {
          setUserProfile(profileResponse.data.data);

          // فلترة البوستات للمستخدم المحدد
          const allPosts = postsResponse.data.data || [];
          const filteredPosts = allPosts.filter(
            (post) => post.author?.id === parseInt(targetUserId)
          );
          setUserPosts(filteredPosts);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching user data:", error);
          setLoading(false);
        });
    }
  }, [targetUserId, baseUrl]);

  if (!user && !userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto">
          <div className="text-8xl text-gray-300">🔒</div>
          <div className="space-y-2">
            <h2 className="heading-lg text-gray-900">Access Restricted</h2>
            <p className="text-body text-gray-600">
              Please login first to view profile page.
            </p>
          </div>
          <button onClick={() => navigate("/")} className="btn-primary">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="loading-spinner mx-auto"></div>
          <p className="text-body text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      {userId && (
        <div className="mb-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <FaArrowLeft className="text-sm" />
            <span className="font-medium">Back to Home</span>
          </button>
        </div>
      )}
      {/* Profile Header */}
      <div className="card-elevated">
        {/* Cover Background */}
        <div className="relative h-32 bg-gradient-to-r from-gray-600 to-red-600">
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
            <img
              src={userProfile?.profile_image || DefaultImageProfile}
              alt="Profile"
              className="avatar-xl border-4 border-white shadow-lg hover-scale"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = DefaultImageProfile;
              }}
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="pt-16 pb-8 px-8 text-center">
          <h1 className="heading-lg text-gray-900 mb-2">{userProfile?.name}</h1>
          <p className="text-body text-gray-600 mb-1">
            @{userProfile?.username}
          </p>
          {userProfile?.email && (
            <p className="text-small text-gray-500 flex items-center justify-center space-x-2">
              <FaEnvelope className="h-4 w-4" />
              <span>{userProfile.email}</span>
            </p>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-6 px-8 pb-8">
          <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-200 hover-lift">
            <FaRegNewspaper className="mx-auto text-red-600 text-3xl mb-3" />
            <p className="text-3xl font-bold text-gray-800 mb-1">
              {userPosts?.length || 0}
            </p>
            <p className="text-body text-gray-600">Posts</p>
          </div>

          <div className="bg-red-50 rounded-xl p-6 text-center border border-red-200 hover-lift">
            <FaRegCommentDots className="mx-auto text-red-700 text-3xl mb-3" />
            <p className="text-3xl font-bold text-gray-800 mb-1">
              {userProfile?.comments_count || 0}
            </p>
            <p className="text-body text-gray-600">Comments</p>
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="heading-lg text-gray-900 mb-2">
            {userId ? `${userProfile?.name}'s Posts` : "My Posts"}
          </h2>
          <p className="text-body text-gray-600">
            {userPosts.length} {userPosts.length === 1 ? "post" : "posts"}{" "}
            shared
          </p>
        </div>

        {userPosts.length === 0 ? (
          <div className="card-elevated p-12 text-center">
            <FaRegNewspaper className="mx-auto text-gray-300 text-6xl mb-6" />
            <h3 className="heading-sm text-gray-600 mb-2">No posts yet</h3>
            <p className="text-body text-gray-500">
              {userId
                ? "This user hasn't shared anything yet."
                : "Start sharing your thoughts with the world!"}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {userPosts.map((post) => (
              <UserPostCard
                key={post.id}
                post={post}
                currentUser={user}
                onPostDelete={handlePostDelete}
                onEditClick={handleEditClick}
                onDeleteClick={handleDeleteClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <ModalAddNewPost
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingPost(null);
        }}
        postData={editingPost}
        onPostUpdate={handlePostUpdate}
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

// Modern Post Card Component for Profile Page
function UserPostCard({
  post,
  currentUser,
  onPostDelete,
  onEditClick,
  onDeleteClick,
}) {
  const navigate = useNavigate();
  const [showActions, setShowActions] = useState(false);

  const handleEditClick = () => {
    onEditClick(post);
    setShowActions(false);
  };

  const handleDeleteClick = () => {
    onDeleteClick(post.id);
    setShowActions(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <article className="card-hover hover-lift group">
      {/* Post Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={post.image}
          alt="Post cover"
          className="img-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Action Menu */}
        {currentUser?.id === post.author?.id && (
          <div className="absolute top-3 right-3">
            <button
              onClick={() => setShowActions(!showActions)}
              className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
            >
              <FiMoreHorizontal className="h-4 w-4 text-gray-700" />
            </button>

            {showActions && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-10 min-w-[120px]">
                <button
                  onClick={handleEditClick}
                  className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-2 transition-colors"
                >
                  <FiEdit3 className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeleteClick(post.id)}
                  className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center space-x-2 transition-colors"
                >
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="p-6">
        <div className="mb-4">
          <p className="text-small text-gray-500 mb-2">
            {formatDate(post.created_at)}
          </p>
          <h3
            className="heading-sm text-gray-800 mb-3 line-clamp-2 hover:text-red-600 transition-colors cursor-pointer"
            onClick={() => navigate(`/comments/${post.id}`)}
          >
            <span className="first-letter:text-xl first-letter:font-bold first-letter:text-red-600 first-letter:mr-1">
              {post.title}
            </span>
          </h3>
        </div>

        <p className="text-body text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {post.body}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button
            onClick={() => navigate(`/comments/${post.id}`)}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors group"
          >
            <IoSend className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="text-small font-medium">
              {post.comments_count || 0}
            </span>
          </button>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex items-center space-x-1">
              {post.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag.id}
                  className="badge badge-gray hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                >
                  #{tag.name}
                </span>
              ))}
              {post.tags.length > 2 && (
                <span className="text-xs text-gray-500">
                  +{post.tags.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default Profile;
