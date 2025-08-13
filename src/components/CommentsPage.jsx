import defaultAvatar from "../assets/avatar.png";
import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaRegCommentDots, FaUser } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { AuthContext } from "../contexts/AuthContext";
import { CommentsContext } from "../contexts/CommentsContext";
import { PostsContext } from "../contexts/PostsContext";
import axios from "axios";

export default function CommentsPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { baseUrl } = useContext(AuthContext);
  const { addComment } = useContext(CommentsContext);
  const { updatePostCommentCount } = useContext(PostsContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const [commentBody, setCommentBody] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setPost(null);
      return;
    }

    axios
      .get(`${baseUrl}/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setPost(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [baseUrl, postId, token]);

  const handleAddComment = () => {
    if (!commentBody.trim()) return;
    setSending(true);

    axios
      .post(
        `${baseUrl}/posts/${post.id}/comments`,
        { body: commentBody },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        // تحديث التعليقات في الواجهة فورًا
        setPost((prevPost) => ({
          ...prevPost,
          comments: [...(prevPost.comments || []), response.data.data],
          comments_count: (prevPost.comments_count || 0) + 1,
        }));
        // تحديث التعليقات في الـ context العام
        addComment(response.data.data);
        // تحديث عدد التعليقات في PostsContext للصفحة الرئيسية
        updatePostCommentCount(parseInt(postId), 1);
        setCommentBody("");
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to add comment.");
      })
      .finally(() => {
        setSending(false);
      });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="loading-spinner mx-auto"></div>
          <p className="text-body text-gray-600">Loading comments...</p>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto">
          <div className="text-8xl text-gray-300">🔒</div>
          <div className="space-y-2">
            <h2 className="heading-lg text-gray-900">Access Restricted</h2>
            <p className="text-body text-gray-600">
              Please log in to view and add comments.
            </p>
          </div>
          <button onClick={() => navigate("/")} className="btn-primary">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto">
          <div className="text-8xl text-gray-300">📝</div>
          <div className="space-y-2">
            <h2 className="heading-lg text-gray-900">Post Not Found</h2>
            <p className="text-body text-gray-600">
              The post you're looking for doesn't exist or has been removed.
            </p>
          </div>
          <button onClick={() => navigate("/")} className="btn-primary">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
        >
          <FaArrowLeft className="text-sm" />
          <span className="font-medium">Back</span>
        </button>
      </div>

      {/* Post Card */}
      <article className="card-elevated">
        {/* Post Header */}
        <div className="flex items-center justify-between p-6 pb-4">
          <div
            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors"
            onClick={() => navigate(`/profile/${post.author?.id}`)}
          >
            <img
              src={post.author?.profile_image || defaultAvatar}
              onError={(e) => {
                e.currentTarget.src = defaultAvatar;
              }}
              alt={post.author?.username || "User"}
              className="avatar-md border-2 border-gray-200 hover:border-red-300 transition-colors"
            />
            <div>
              <h4 className="text-body font-semibold text-gray-800 hover:text-red-600 transition-colors">
                {post.author?.username || "Unknown"}
              </h4>
              <p className="text-small text-gray-500">
                {formatDate(post.created_at)}
              </p>
            </div>
          </div>
        </div>

        {/* Post Image */}
        <div className="relative overflow-hidden">
          <img
            src={post.image}
            alt="Post cover"
            className="w-full h-96 img-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Post Content */}
        <div className="p-6">
          <h1 className="heading-lg text-gray-900 mb-4">
            <span className="first-letter:text-4xl first-letter:font-bold first-letter:text-red-600 first-letter:mr-1">
              {post.title}
            </span>
          </h1>

          <p className="text-body text-gray-600 leading-relaxed mb-6">
            {post.body}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="badge badge-gray hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}
        </div>
        {/* Comments Section */}
        <div className="px-6 pb-6">
          <div className="border-t border-gray-100 pt-6">
            <div className="flex items-center space-x-3 mb-6">
              <FaRegCommentDots className="h-6 w-6 text-red-600" />
              <h2 className="heading-md text-gray-900">
                Comments ({post.comments_count || 0})
              </h2>
            </div>

            {!post.comments || post.comments.length === 0 ? (
              <div className="text-center py-12">
                <FaRegCommentDots className="mx-auto text-gray-300 text-4xl mb-4" />
                <p className="text-body text-gray-500">No comments yet.</p>
                <p className="text-small text-gray-400 mt-2">
                  Be the first to share your thoughts!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {post.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={comment.author?.profile_image || defaultAvatar}
                        onError={(e) => {
                          e.currentTarget.src = defaultAvatar;
                        }}
                        alt={comment.author?.username || "User"}
                        className="avatar-md border-2 border-gray-200 hover:border-red-300 transition-colors cursor-pointer"
                        onClick={() =>
                          navigate(`/profile/${comment.author?.id}`)
                        }
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4
                            className="text-body font-semibold text-gray-800 hover:text-red-600 transition-colors cursor-pointer"
                            onClick={() =>
                              navigate(`/profile/${comment.author?.id}`)
                            }
                          >
                            {comment.author?.username || "Unknown"}
                          </h4>
                          <span className="text-small text-gray-500">
                            {formatDate(comment.created_at)}
                          </span>
                        </div>
                        <p className="text-body text-gray-700 leading-relaxed">
                          {comment.body}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add Comment Section */}
        {token ? (
          <div className="px-6 pb-6">
            <div className="border-t border-gray-100 pt-6">
              <h3 className="heading-sm text-gray-900 mb-4">Add a comment</h3>
              <div className="flex items-end space-x-4">
                <div className="flex-1">
                  <textarea
                    placeholder="Share your thoughts..."
                    className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                    rows="3"
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    disabled={sending}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleAddComment();
                      }
                    }}
                  />
                </div>
                <button
                  onClick={handleAddComment}
                  disabled={sending || !commentBody.trim()}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                    sending || !commentBody.trim()
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "btn-primary"
                  }`}
                >
                  {sending ? (
                    <>
                      <div className="loading-spinner w-4 h-4"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <IoSend className="h-4 w-4" />
                      <span>Send</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-small text-gray-500 mt-2">
                Press Enter to send, Shift+Enter for new line
              </p>
            </div>
          </div>
        ) : (
          <div className="px-6 pb-6">
            <div className="border-t border-gray-100 pt-6 text-center">
              <FaUser className="mx-auto text-gray-300 text-3xl mb-3" />
              <p className="text-body text-gray-500 mb-4">
                Please log in to add a comment.
              </p>
              <button onClick={() => navigate("/")} className="btn-primary">
                Go to Home
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
