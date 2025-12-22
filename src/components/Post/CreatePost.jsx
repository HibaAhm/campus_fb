import React, { useState } from 'react';
import { IoImageOutline, IoVideocamOutline, IoLocationOutline, IoCalendarOutline, IoClose } from 'react-icons/io5';
import useAuthStore from '../../store/authStore';
import usePostsStore from '../../store/postsStore';
import Card from '../Card';
import Button from '../Button';
import LoadingSpinner from '../Loading';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [mediaFiles, setMediaFiles] = useState([]);
  const [mediaPreviews, setMediaPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuthStore();
  const { createPost } = usePostsStore();

  const handleMediaChange = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = [];
    const newFiles = [];

    files.forEach((file) => {
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        newFiles.push(file);
        const reader = new FileReader();
        reader.onload = (event) => {
          newPreviews.push({
            url: event.target.result,
            type: file.type,
            file,
          });
          if (newPreviews.length === files.length) {
            setMediaPreviews([...mediaPreviews, ...newPreviews]);
          }
        };
        reader.readAsDataURL(file);
      }
    });

    setMediaFiles([...mediaFiles, ...newFiles]);
  };

  const removeMedia = (index) => {
    setMediaFiles(mediaFiles.filter((_, i) => i !== index));
    setMediaPreviews(mediaPreviews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && mediaFiles.length === 0) return;

    setIsSubmitting(true);
    
    const postData = {
      content: content.trim(),
      media: mediaPreviews.map((preview) => ({
        url: preview.url,
        type: preview.type,
      })),
    };

    const result = await createPost(postData);
    if (result.success) {
      setContent('');
      setMediaFiles([]);
      setMediaPreviews([]);
      if (onPostCreated) onPostCreated();
    }
    setIsSubmitting(false);
  };

  return (
    <Card className="mb-4">
      <div className="flex items-start space-x-3">
        <img
          src={user?.avatar || '/default-avatar.png'}
          alt={user?.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
        />
        <form onSubmit={handleSubmit} className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening?"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 transition-colors"
            rows="3"
          />

          {/* Media Previews */}
          {mediaPreviews.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {mediaPreviews.map((preview, index) => (
                <div key={index} className="relative">
                  {preview.type.startsWith('image/') ? (
                    <img
                      src={preview.url}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  ) : (
                    <video
                      src={preview.url}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => removeMedia(index)}
                    className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-70 transition-opacity"
                  >
                    <IoClose className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-4">
              <label className="cursor-pointer text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors group">
                <IoImageOutline className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="ml-2 text-sm hidden sm:inline">Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleMediaChange}
                  className="hidden"
                />
              </label>
              <label className="cursor-pointer text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group">
                <IoVideocamOutline className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="ml-2 text-sm hidden sm:inline">Video</span>
                <input
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={handleMediaChange}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors group"
              >
                <IoLocationOutline className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="ml-2 text-sm hidden sm:inline">Location</span>
              </button>
              <button
                type="button"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
              >
                <IoCalendarOutline className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="ml-2 text-sm hidden sm:inline">Schedule</span>
              </button>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || (!content.trim() && mediaFiles.length === 0)}
              className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700"
            >
              {isSubmitting ? <LoadingSpinner size="sm" /> : 'Share'}
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
};

export default CreatePost;
