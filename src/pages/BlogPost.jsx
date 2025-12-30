import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { posts } from '../data';
import AdPlaceholder from '../components/AdPlaceholder';
import BlogCard from '../components/BlogCard';

const BlogPost = () => {
  if (!posts || posts.length === 0) {
    console.error("Posts data missing or empty");
    return <div className="text-center py-20">Loading data...</div>;
  }

  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  
  if (!post) {
    console.warn(`Post not found for slug: ${slug}`);
    return <div className="text-center py-20 text-xl font-serif">Article not found.</div>;
  }

  // Calculate related posts only after confirming post exists
  const relatedPosts = posts.filter(p => p.category === post.category && p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
       <div className="bg-gray-50 py-4 hidden md:block">
        <AdPlaceholder width={728} height={90} label="Leaderboard Ad" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Column */}
          <article className="lg:col-span-8">
            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center space-x-2 text-sm text-sky-800 font-bold uppercase tracking-wider mb-3">
                <span>{post.category}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center justify-between border-t border-b border-gray-100 py-4">
                <div className="flex items-center space-x-3">
                   <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                        {post.author.charAt(0)}
                   </div>
                   <div>
                       <p className="text-sm font-semibold text-gray-900">{post.author}</p>
                       <p className="text-xs text-gray-500">{post.date} • {post.readTime}</p>
                   </div>
                </div>
                 {/* Social Share placeholder */}
                 <div className="text-gray-400 text-sm hidden sm:block">Share this article</div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="mb-8 overflow-hidden rounded-sm">
                <img src={post.image} alt={post.title} className="w-full h-auto object-cover" />
                <p className="text-sm text-gray-500 mt-2 italic text-right">Photo by Unsplash</p>
            </div>

            {/* Ad Placement Below Header */}
            <div className="my-8">
              <AdPlaceholder width={728} height={90} label="In-Article Ad (Top)" />
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-sky-900 prose-a:text-red-600 hover:prose-a:text-red-700">
              <p className="lead text-xl text-gray-600 mb-6 font-serif">{post.excerpt}</p>
              
               {/* Simulate paragraphs for layout purposes since data is short */}
               <p>{post.content}</p>
               <p>Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum.</p>
               
               {/* In-content Ad */}
               <div className="float-left mr-6 mb-6 my-4">
                  <AdPlaceholder width={336} height={280} label="In-Content Ad" />
               </div>

               <p>Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna.</p>
               <p>Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, metus. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia.</p>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Sticky Ad */}
            <div className="sticky top-24">
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 border-l-4 border-red-600 pl-3 mb-4">Trending Now</h3>
                    <ul className="space-y-4">
                        {posts.slice(0, 4).map((p, idx) => (
                            <li key={p.id} className="flex items-start space-x-3 group cursor-pointer">
                                <span className="text-4xl font-serif font-bold text-gray-200 group-hover:text-red-200">{idx + 1}</span>
                                <Link to={`/post/${p.slug}`} className="text-base font-semibold text-gray-700 group-hover:text-red-600 leading-snug pt-1">
                                    {p.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <AdPlaceholder width={300} height={600} label="Sidebar Sticky Ad" />
            </div>
          </aside>
        </div>
        
        {/* Related Articles */}
        <div className="mt-16 border-t border-gray-200 pt-10">
             <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Related Articles</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map(post => (
                    <BlogCard key={post.id} post={post} />
                ))}
            </div>
        </div>

        {/* End of Page Ad */}
        <div className="mt-12 flex justify-center">
            <AdPlaceholder width={728} height={90} label="Bottom Ad" />
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
