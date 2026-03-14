import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpenIcon, 
  VideoCameraIcon, 
  CurrencyDollarIcon,
  ChartBarIcon,
  LockClosedIcon,
  StarIcon,
  ClockIcon,
  EyeIcon,
  HeartIcon,
  ChatBubbleLeftIcon 
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { FEATURED_ARTICLES, PREMIUM_COURSES, CATEGORIES } from '../constants/data';

const ContentShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [contentType, setContentType] = useState('articles'); // 'articles' or 'courses'

  const categories = [
    { id: 'all', name: 'All Categories', icon: '📚', articleCount: 0 },
    ...CATEGORIES,
  ];

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 mb-4">
            <BookOpenIcon className="h-5 w-5 mr-2" />
            <span className="font-semibold">Premium Content Library</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Learn, Build, <span className="gradient-text">Earn</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access exclusive technical content that generates revenue. Our platform
            transforms knowledge into sustainable income streams.
          </p>
        </div>

        {/* Content Type Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-xl p-1 inline-flex">
            <button
              onClick={() => setContentType('articles')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2 ${
                contentType === 'articles'
                  ? 'bg-white text-primary-600 shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BookOpenIcon className="h-5 w-5" />
              <span>Articles</span>
              <span className="px-2 py-1 bg-gray-200 rounded-full text-xs">
                {FEATURED_ARTICLES.length}+
              </span>
            </button>
            <button
              onClick={() => setContentType('courses')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2 ${
                contentType === 'courses'
                  ? 'bg-white text-primary-600 shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <VideoCameraIcon className="h-5 w-5" />
              <span>Courses</span>
              <span className="px-2 py-1 bg-gray-200 rounded-full text-xs">
                {PREMIUM_COURSES.length}+
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-1">{category.icon}</span>
                {category.name}
                {category.id !== 'all' && (
                  <span className="ml-2 px-2 py-0.5 bg-gray-200 rounded-full text-xs">
                    {category.articleCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {contentType === 'articles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_ARTICLES.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
              >
                {/* Article Header */}
                <div className="p-6">
                  {/* Category Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{article.category.icon}</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                        {article.category.name}
                      </span>
                    </div>
                    {article.isPremium && (
                      <div className="flex items-center space-x-1 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full">
                        <CurrencyDollarIcon className="h-4 w-4" />
                        <span className="text-sm font-medium">Premium</span>
                      </div>
                    )}
                  </div>

                  {/* Article Info */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Difficulty Badge */}
                  <div className="mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      article.difficulty === 'beginner'
                        ? 'bg-green-100 text-green-800'
                        : article.difficulty === 'intermediate'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {article.difficulty === 'beginner' && '👶 Beginner'}
                      {article.difficulty === 'intermediate' && '🚀 Intermediate'}
                      {article.difficulty === 'advanced' && '🔥 Advanced'}
                    </span>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div>
                      <div className="font-medium text-gray-900">
                        {article.author.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(article.publishedAt)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Article Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t">
                  <div className="flex justify-between items-center">
                    {/* Stats */}
                    <div className="flex space-x-4 text-gray-600">
                      <div className="flex items-center space-x-1">
                        <EyeIcon className="h-4 w-4" />
                        <span className="text-sm">{article.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <HeartIcon className="h-4 w-4" />
                        <span className="text-sm">{article.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ChatBubbleLeftIcon className="h-4 w-4" />
                        <span className="text-sm">{article.comments}</span>
                      </div>
                    </div>

                    {/* Read Time */}
                    <div className="flex items-center space-x-1 text-gray-600">
                      <ClockIcon className="h-4 w-4" />
                      <span className="text-sm">{article.readTime} min</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full mt-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
                    article.isPremium
                      ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}>
                    {article.isPremium ? (
                      <>
                        <LockClosedIcon className="h-5 w-5" />
                        <span>Unlock Premium - $9.99</span>
                      </>
                    ) : (
                      <>
                        <BookOpenIcon className="h-5 w-5" />
                        <span>Read Article</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Courses Grid */}
        {contentType === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PREMIUM_COURSES.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
              >
                {/* Course Thumbnail */}
                <div className="relative h-48">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg">
                    <div className="flex items-center space-x-1">
                      <CurrencyDollarIcon className="h-5 w-5 text-primary-600" />
                      <span className="font-bold text-gray-900">{course.price}</span>
                    </div>
                  </div>
                  {/* Level Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium bg-white shadow-lg">
                    {course.level === 'beginner' && '👶 Beginner'}
                    {course.level === 'intermediate' && '🚀 Intermediate'}
                    {course.level === 'advanced' && '🔥 Advanced'}
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Course Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{course.lessons}</div>
                      <div className="text-sm text-gray-500">Lessons</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{course.duration}</div>
                      <div className="text-sm text-gray-500">Duration</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{course.students}</div>
                      <div className="text-sm text-gray-500">Students</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{course.rating}</div>
                      <div className="text-sm text-gray-500">
                        <StarIcon className="h-4 w-4 inline text-yellow-500" /> Rating
                      </div>
                    </div>
                  </div>

                  {/* Instructor Info */}
                  <div className="flex items-center space-x-3 mb-6">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div>
                      <div className="font-medium text-gray-900">
                        {course.instructor.name}
                      </div>
                      <div className="text-sm text-gray-500">Instructor</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <button className="flex-1 btn-primary py-3">
                      Enroll Now
                    </button>
                    <button className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:border-primary-500 hover:text-primary-600 transition-colors">
                      Preview
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Content Monetization Stats */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary-500 to-blue-600 rounded-2xl text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">$2.8M+</div>
              <div className="text-primary-100">Total Platform Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">45%</div>
              <div className="text-primary-100">Average Author Earnings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-primary-100">Countries Reached</div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-primary-100 mb-6">
              Join our creator program and earn up to 70% revenue share on premium content
            </p>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2 mx-auto">
              <ChartBarIcon className="h-5 w-5" />
              <span>View Creator Earnings Dashboard</span>
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Start Earning?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you want to learn or create content, our platform provides
            everything you need to monetize your technical skills.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup/creator"
              className="btn-primary px-8 py-3 flex items-center space-x-2"
            >
              <CurrencyDollarIcon className="h-5 w-5" />
              <span>Become a Creator</span>
            </Link>
            <Link
              to="/courses"
              className="px-8 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center space-x-2"
            >
              <BookOpenIcon className="h-5 w-5" />
              <span>Browse All Courses</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentShowcase;