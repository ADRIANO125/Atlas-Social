import { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiImage, FiType, FiFileText } from "react-icons/fi";
import axios from "axios";
import { ToastContext } from "../../contexts/ToastContext";
import { AuthContext } from "../../contexts/AuthContext";
import { PostsContext } from "../../contexts/PostsContext";

export default function ModalAddNewPost({
  open,
  onClose,
  postData,
  onPostUpdate,
}) {
  const { showToast } = useContext(ToastContext);
  const { baseUrl } = useContext(AuthContext);
  const { addPost, updatePost } = useContext(PostsContext);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (postData) {
      setTitle(postData.title || "");
      setBody(postData.body || "");
      setImage(null);
    } else {
      setTitle("");
      setBody("");
      setImage(null);
    }
  }, [postData, open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const token = localStorage.getItem("token");

      if (postData) {
        // تعديل البوست - استخدام POST مع _method
        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("title", title);
        formData.append("body", body);
        if (image) formData.append("image", image);

        const response = await axios.post(
          `${baseUrl}/posts/${postData.id}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("Update response:", response.data);
        updatePost(response.data.data);

        // تحديث البوست في صفحة البروفايل
        if (onPostUpdate) {
          onPostUpdate(response.data.data);
        }

        showToast("Post updated successfully!", "success");
      } else {
        // إضافة بوست جديد
        const formData = new FormData();
        formData.append("title", title);
        formData.append("body", body);
        if (image) formData.append("image", image);

        const response = await axios.post(`${baseUrl}/posts`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Create response:", response.data);
        addPost(response.data.data);
        showToast("Post added successfully!", "success");
      }

      onClose();
    } catch (error) {
      console.error("Error:", error);
      showToast(
        error.response?.data?.message || "Something went wrong!",
        "error"
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Backdrop - Full Screen Overlay */}
        <motion.div
          className="absolute inset-0 bg-gray-900/85 backdrop-blur-lg fullscreen-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9998,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100"
          style={{ zIndex: 10000 }}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-gray-600 to-red-600 px-6 py-8 text-white">
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
              disabled={sending}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiX className="h-5 w-5" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-2">
                {postData ? "Edit Post" : "Create New Post"}
              </h2>
              <p className="text-white/80">
                {postData
                  ? "Update your post with new content"
                  : "Share your thoughts with the world"}
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <motion.form
            className="p-6 space-y-6"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Title Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label
                htmlFor="title"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiType className="h-4 w-4 text-red-500" />
                <span>Post Title</span>
              </label>
              <motion.input
                id="title"
                type="text"
                placeholder="Enter an engaging title..."
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                disabled={sending}
                whileFocus={{ scale: 1.02 }}
              />
            </motion.div>

            {/* Body Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label
                htmlFor="body"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiFileText className="h-4 w-4 text-red-500" />
                <span>Content</span>
              </label>
              <motion.textarea
                id="body"
                rows="4"
                placeholder="Share your thoughts, ideas, or story..."
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
                disabled={sending}
                whileFocus={{ scale: 1.02 }}
              />
            </motion.div>

            {/* Image Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <label
                htmlFor="image"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiImage className="h-4 w-4 text-red-500" />
                <span>Cover Image</span>
              </label>
              <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                  onChange={(e) => setImage(e.target.files[0])}
                  disabled={sending}
                />
              </motion.div>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className={`w-full py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                sending
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-500/25"
              }`}
              disabled={sending}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={!sending ? { scale: 1.02, y: -2 } : {}}
              whileTap={!sending ? { scale: 0.98 } : {}}
            >
              {sending ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <span>{postData ? "Saving..." : "Publishing..."}</span>
                </>
              ) : (
                <span>{postData ? "Save Changes" : "Publish Post"}</span>
              )}
            </motion.button>
          </motion.form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
