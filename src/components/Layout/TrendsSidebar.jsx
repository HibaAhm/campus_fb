import React from 'react';
import { IoTrendingUp } from 'react-icons/io5';
import Card from '../Card';
import Button from '../Button';

const TrendsSidebar = () => {
  // Mock trends data
  const trends = [
    { hashtag: '#CampusLife', shares: '97k' },
    { hashtag: '#StudyGroup', shares: '80.5k' },
    { hashtag: '#CampusEvents', shares: '75.5k' },
    { hashtag: '#ReactJS', shares: '72k' },
    { hashtag: '#TechTalk', shares: '71.9k' },
    { hashtag: '#StudentLife', shares: '20k' },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <IoTrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">Trends for you</h3>
        </div>
        <div className="space-y-4">
          {trends.map((trend, index) => (
            <div
              key={index}
              className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 p-2 rounded-lg transition-colors"
            >
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {trend.hashtag}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{trend.shares} shares</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="text-white p-6 dark:bg-gradient-to-br dark:from-blue-900 dark:to-blue-700" style={{ background: 'linear-gradient(to bottom right, #3b82f6, #2563eb)' }}>
        <h3 className="font-bold text-lg mb-2">Share Your Thoughts</h3>
        <p className="text-sm text-white/90 mb-4">
          Connect with your campus community and share what's on your mind.
        </p>
        <Button variant="outline" className="w-full bg-white text-blue-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700 border-white dark:border-gray-700">
          Share Now
        </Button>
      </Card>
    </div>
  );
};

export default TrendsSidebar;

