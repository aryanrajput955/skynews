import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ post }) => {
  return (
    <div className="group flex flex-col h-full bg-white transition-opacity duration-300 hover:opacity-90">
      <Link to={`/post/${post.slug}`} className="block overflow-hidden relative aspect-[3/2] mb-4">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
        />
      </Link>
      <div className="flex-grow flex flex-col">
        <div className="flex items-center space-x-2 mb-2">
            <span className="text-red-600 text-xs font-bold uppercase tracking-wider">{post.category}</span>
            <span className="text-gray-300 text-xs">•</span>
            <span className="text-gray-400 text-xs uppercase tracking-wide">{post.date}</span>
        </div>
        <h3 className="text-xl font-serif font-medium text-gray-900 mb-2 leading-tight group-hover:text-red-700 transition-colors">
          <Link to={`/post/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed font-serif">
          {post.excerpt}
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
