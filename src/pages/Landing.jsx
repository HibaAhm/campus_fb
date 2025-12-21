import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Welcome to Campus
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Connect with your campus community. Share moments, join groups, and stay connected with fellow students.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/register">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg">Sign In</Button>
            </Link>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-lg p-6 transition-all hover:shadow-xl dark:hover:shadow-2xl">
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Connect</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Build meaningful connections with students across your campus.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-lg p-6 transition-all hover:shadow-xl dark:hover:shadow-2xl">
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Share</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Share your experiences, thoughts, and moments with your community.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-lg p-6 transition-all hover:shadow-xl dark:hover:shadow-2xl">
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Engage</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Join groups, participate in discussions, and stay updated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;

