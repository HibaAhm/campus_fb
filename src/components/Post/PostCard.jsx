import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { 
  IoHeartOutline, 
  IoHeart, 
  IoChatbubbleOutline,
  IoEllipsisHorizontal,
  IoTrashOutline,
  IoCreateOutline,
  IoShareSocialOutline
} from 'react-icons/io5';
import useAuthStore from '../../store/authStore';
import usePostsStore from '../../store/postsStore';
import Card from '../Card';
import Button from '../Button';
import CommentSection from './CommentSection';
import Modal from '../Modal';

const PostCard = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const { user } = useAuthStore();
  const { toggleLike, deletePost, updatePost } = usePostsStore();
  const isOwner = user?._id === post.author?._id;

  const handleLike = async () => {
    await toggleLike(post._id);
  };

  const handleDelete = async () => {
    await deletePost(post._id);
    setShowDeleteModal(false);
  };

  const handleEdit = async () => {
    const result = await updatePost(post._id, { content: editContent });
    if (result.success) {
      setIsEditing(false);
    }
  };

  return (
    <>
      <Card className="mb-4">
        {/* Post Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <Link to={`/profile/${post.author?._id}`}>
              <img
                src={post.author?.avatar || '/default-avatar.png'}
                alt={post.author?.name}
                className="w-10 h-10 rounded-full mr-3 object-cover"
              />
            </Link>
            <div>
              <Link
                to={`/profile/${post.author?._id}`}
                className="font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {post.author?.name}
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>

          {isOwner && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="text-gray-400 hover:text-gray-600"
              >
                <IoEllipsisHorizontal className="w-5 h-5" />
              </button>
              {showMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-20">
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setShowMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center"
                    >
                      <IoCreateOutline className="w-4 h-4 mr-2" />
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteModal(true);
                        setShowMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center"
                    >
                      <IoTrashOutline className="w-4 h-4 mr-2" />
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Post Content */}
        {isEditing ? (
          <div className="mb-4">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              rows="4"
            />
            <div className="flex justify-end space-x-2 mt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsEditing(false);
                  setEditContent(post.content);
                }}
              >
                Cancel
              </Button>
              <Button size="sm" onClick={handleEdit}>
                Save
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-gray-900 dark:text-gray-100 mb-4 whitespace-pre-wrap">{post.content}</p>
        )}

        {/* Post Media */}
        {post.media && post.media.length > 0 && (
          <div className="mb-4">
            {post.media.map((media, index) => (
              <div key={index} className="mb-2">
                {media.type?.startsWith('image/') ? (
                  <img
                    src={media.url}
                    alt={`Post media ${index + 1}`}
                    className="w-full rounded-lg object-cover max-h-96"
                  />
                ) : (
                  <video
                    src={media.url}
                    controls
                    className="w-full rounded-lg max-h-96"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Post Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-6">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 transition-colors ${
                post.isLiked 
                  ? 'text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              {post.isLiked ? (
                <IoHeart className="w-6 h-6 fill-current" />
              ) : (
                <IoHeartOutline className="w-6 h-6" />
              )}
              <span className="text-sm font-medium">{post.likesCount || 0}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <IoChatbubbleOutline className="w-6 h-6" />
              <span className="text-sm font-medium">{post.comments?.length || 0}</span>
            </button>

            <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <IoShareSocialOutline className="w-6 h-6" />
              <span className="text-sm font-medium">Share</span>
            </button>
          </div>
        </div>
        
        {post.likesCount > 0 && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            {post.likesCount} {post.likesCount === 1 ? 'like' : 'likes'}
          </p>
        )}

        {/* Comments Section */}
        {showComments && (
          <CommentSection postId={post._id} comments={post.comments || []} />
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Post"
        size="sm"
      >
        <p className="mb-4 text-gray-700 dark:text-gray-300">Are you sure you want to delete this post? This action cannot be undone.</p>
        <div className="flex justify-end space-x-2">
          <Button
            variant="secondary"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default PostCard;

