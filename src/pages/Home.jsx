import React from 'react';
import { posts } from '../data';
import BlogCard from '../components/BlogCard';
import AdPlaceholder from '../components/AdPlaceholder';
import { Link, useParams } from 'react-router-dom';

const Home = () => {
  const { category } = useParams();
  
  const currentCategory = category ? category.charAt(0).toUpperCase() + category.slice(1) : null;

  const featuredPost = posts[0];
  const secondaryFeatured = posts.slice(1, 4);
  
  const getCategoryPosts = (cat) => posts.filter(post => post.category === cat);

  const categoriesToShow = currentCategory 
    ? [currentCategory] 
    : ['Travel', 'Fashion', 'Health', 'Entertainment', 'Tech'];

  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans">
      
      {/* Top Advertisement */}
      <div className="bg-white py-6 flex justify-center border-b border-gray-100">
        <AdPlaceholder width={970} height={90} label="Leaderboard Ad" />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* HERO SECTION - Minimalist Editorial */}
        {!currentCategory && (
            <section className="mb-20 border-b border-gray-100 pb-16">
                
                {/* Section Header */}
                <div className="flex items-center mb-8">
                     <div className="w-3 h-3 bg-red-600 mr-3"></div>
                     <span className="text-sm font-bold tracking-[0.2em] uppercase text-gray-900">Top Stories</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    
                    {/* Main Featured - Large Left Column */}
                    <div className="lg:col-span-8 group cursor-pointer">
                        <Link to={`/post/${featuredPost.slug}`}>
                            <div className="relative aspect-[16/10] mb-6 overflow-hidden">
                                <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" />
                            </div>
                            <div className="max-w-3xl">
                                <span className="text-red-600 font-bold text-xs uppercase tracking-wider mb-2 block">{featuredPost.category}</span>
                                <h1 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-4 leading-tight group-hover:text-red-700 transition-colors">
                                    {featuredPost.title}
                                </h1>
                                <p className="text-gray-500 text-lg leading-relaxed font-serif">{featuredPost.excerpt}</p>
                            </div>
                        </Link>
                    </div>

                    {/* Secondary - Right Column List */}
                    <div className="lg:col-span-4 flex flex-col justify-between border-l border-gray-100 pl-10">
                        {secondaryFeatured.map((post, idx) => (
                             <div key={post.id} className={`${idx !== secondaryFeatured.length - 1 ? 'border-b border-gray-100 pb-8 mb-8' : ''} group`}>
                                 <Link to={`/post/${post.slug}`}>
                                     <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 block">{post.category}</span>
                                     <h3 className="text-xl font-serif font-medium text-gray-900 mb-2 leading-snug group-hover:text-red-700 transition-colors">
                                         {post.title}
                                     </h3>
                                     <span className="text-xs text-gray-400 block">{post.date}</span>
                                 </Link>
                             </div>
                        ))}
                    </div>
                </div>
            </section>
        )}

        {/* Category Page Title */}
        {currentCategory && (
            <div className="mb-12 py-8 border-b border-gray-100">
                <span className="text-red-600 font-bold tracking-widest uppercase text-xs mb-3 block">Category</span>
                <h1 className="text-5xl font-serif font-medium text-gray-900">{currentCategory}</h1>
            </div>
        )}

        {/* Categories Grid */}
        {categoriesToShow.map((categoryName) => (
            <section key={categoryName} className="mb-16">
                 <div className="flex items-center justify-between mb-10 border-t border-gray-900 pt-4">
                    <h2 className="text-2xl font-serif font-bold text-gray-900 uppercase tracking-widest">{categoryName}</h2>
                    {!currentCategory && (
                        <Link to={`/category/${categoryName.toLowerCase()}`} className="text-xs font-bold text-red-600 hover:text-black uppercase tracking-widest transition-colors">
                            View All
                        </Link>
                    )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {getCategoryPosts(categoryName).map(post => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                    {getCategoryPosts(categoryName).length === 0 && (
                         <div className="col-span-full py-12 text-center text-gray-400 italic font-serif">
                            No articles found in {categoryName}.
                        </div>
                    )}
                </div>
            </section>
        ))}

        {/* Simple Minimal Newsletter */}
        {!currentCategory && (
            <section className="bg-gray-50 py-16 px-4 text-center border-t border-gray-100 mt-20">
                <h2 className="text-2xl font-serif font-medium text-gray-900 mb-2">The Daily Briefing</h2>
                <p className="text-gray-500 mb-6 font-serif italic text-sm">Essential news, curated daily.</p>
                <div className="flex max-w-sm mx-auto border-b border-gray-300 pb-1">
                    <input type="email" placeholder="Your email address" className="bg-transparent flex-grow px-2 py-2 text-gray-900 focus:outline-none placeholder-gray-400 text-sm" />
                    <button className="text-gray-900 font-bold text-xs uppercase tracking-widest hover:text-red-600 transition-colors">Subscribe</button>
                </div>
            </section>
        )}

      </main>
    </div>
  );
};

export default Home;
