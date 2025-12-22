import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { IoTrashOutline } from 'react-icons/io5';
import useAuthStore from '../../store/authStore';
import usePostsStore from '../../store/postsStore';
import Input from '../Input';
import Button from '../Button';

const CommentSection = ({ postId, comments: initialComments }) => {
  const [comments, setComments] = useState(initialComments || []);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuthStore();
  const { addComment, deleteComment } = usePostsStore();

  // Sync with parent when comments prop changes
  React.useEffect(() => {
    if (initialComments) {
      setComments(initialComments);
    }
  }, [initialComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    const result = await addComment(postId, newComment);
    if (result.success) {
      setComments([...comments, result.comment]);
      setNewComment('');
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (commentId) => {
    const result = await deleteComment(postId, commentId);
    if (result.success) {
      setComments(comments.filter((c) => c._id !== commentId));
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex space-x-2">
          <img
            src={user?.avatar || '/default-avatar.png'}
            alt={user?.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex-1">
            <Input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="mb-0"
            />
          </div>
          <Button type="submit" disabled={isSubmitting || !newComment.trim()}>
            Post
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-3">
        {comments.map((comment) => (
          <div key={comment._id} className="flex space-x-2">
            <img
              src={comment.author?.avatar || '/default-avatar.png'}
              alt={comment.author?.name}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                    {comment.author?.name}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">{comment.content}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </p>
                </div>
                {user?._id === comment.author?._id && (
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 ml-2"
                  >
                    <IoTrashOutline className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;

