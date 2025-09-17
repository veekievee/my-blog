"use client";

import { useState, useEffect, } from 'react';


const blogPosts = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    slug: "getting-started-nextjs",
    excerpt: "Learn how Next.js makes React development easier with built-in features like routing, SSR, and optimization.",
    content: `Next.js is a powerful React framework that provides many features out of the box. Here's what makes it special:

**Key Features:**
- File-based routing
- Server-side rendering (SSR)
- Static site generation (SSG)
- API routes
- Image optimization
- Built-in CSS support

**Getting Started:**
Simply run \`npx create-next-app@latest my-blog\` and you're ready to go!

Next.js handles the complex setup so you can focus on building your application.`,
    author: "oki victoria",
    date: "2025-09-17",
    category: "Web Development",
    readTime: "5 min read",
    image: "💻"
  },
  {
    id: 2,
    title: "The Power of React Hooks",
    slug: "power-of-react-hooks",
    excerpt: "Discover how React Hooks revolutionized component logic and made functional components more powerful than ever.",
    content: `React Hooks changed everything when they were introduced in React 16.8. Here's why they're so important:

**Before Hooks:**
- Class components for state
- Lifecycle methods
- Complex logic sharing

**After Hooks:**
- Functional components everywhere
- useState for state management
- useEffect for side effects
- Custom hooks for logic sharing

**Popular Hooks:**
- useState - State management
- useEffect - Side effects
- useContext - Context consumption
- useReducer - Complex state logic
- useMemo - Performance optimization

Hooks make React code more reusable and easier to understand!`,
    author: "Jane stephen",
    date: "2025-09-17",
    category: "React",
    readTime: "7 min read",
    image: "⚛️"
  },
  {
    id: 3,
    title: "Modern CSS Techniques",
    slug: "modern-css-techniques",
    excerpt: "Explore modern CSS features like Grid, Flexbox, and CSS Variables that make styling easier and more maintainable.",
    content: `CSS has evolved tremendously in recent years. Here are the modern techniques every developer should know:

**CSS Grid:**
- Two-dimensional layout system
- Perfect for complex layouts
- Works great with Flexbox

**CSS Custom Properties (Variables):**
- Dynamic values
- Theme switching
- Better maintainability

**Flexbox:**
- One-dimensional layout
- Perfect for navigation and cards
- Easy alignment and distribution

**Modern Units:**
- rem and em for scalable design
- vw and vh for viewport-relative sizing
- clamp() for responsive typography
These tools make CSS more powerful and developer-friendly than ever!`,
    author: "oki victoria",
    date: "2025-09-17",
    category: "CSS",
    readTime: "6 min read",
    image: "🎨"
  },
  {
    id: 4,
    title: "why you should learn Git as a developer",
    slug: "why-learn-Git",
    excerpt:" Version control is essential. Here's why gits should be your toolkit.",
    content:` "Git is a version control system every developer should master. it allows you save your work collaborate with others and avoid losing progress"

    **Benefit**
    - Track code changes
    - collaborate with teams using branches and merges
    - Revert mistakes easily
    - push your project to gitHub as a portfolio

    **Commands to know:*
    \'\'\'bash
    git init
    git add
    git comit -m message
    git push origion master
    \'\'\'

    dont just write code-manage it like a pro.`,
    author: "oki victoria",
    date: "2025-09-17",
    category: "Git",
    readTime: "6 min read",
    image: "🎨"
  }
];

export default function NextJsBlog() {
  const [posts, setPosts] = useState(blogPosts);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  
  const categories = ['All', ...new Set(posts.map(post => post.category))];

  
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  
  const openPost = (post) => {
    setSelectedPost(post);
  };

  const closePost = () => {
    setSelectedPost(null);
  };

  
  const BlogHeader = () => (
    <header className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-4">📝 My Developer Blog</h1>
        <p className="text-xl text-gray-300 mb-8">Sharing knowledge about web development, React, and modern technologies</p>
        <div className="flex justify-center items-center gap-4 text-sm text-gray-400">
          <span>🚀 Built with Next.js</span>
          <span>⚛️ Powered by React</span>
          <span>🎨 Styled with Tailwind</span>
        </div>
      </div>
    </header>
  );

  
  const SearchAndFilter = () => (
    <div className="bg-white py-8 shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:ring-gray-600 focus:border-transparent bg-white"
            />
          </div>

          
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  
  const PostCard = ({ post }) => (
    <article 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={() => openPost(post)}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-4xl">{post.image}</span>
          <span className="bg-gray-200 text-black text-xs font-medium px-2.5 py-0.5 rounded-full">
            {post.category}
          </span>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-black transition-colors">
          {post.title}
        </h2>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <span>👤 {post.author}</span>
            <span>📅 {new Date(post.date).toLocaleDateString()}</span>
          </div>
          <span>⏱️ {post.readTime}</span>
        </div>
      </div>
    </article>
  );

  
  const FullPostView = ({ post }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full my-8 shadow-2xl">
        
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{post.image}</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{post.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                <span>👤 {post.author}</span>
                <span>📅 {new Date(post.date).toLocaleDateString()}</span>
                <span>⏱️ {post.readTime}</span>
                <span className="bg-gray-200 text-black px-2 py-1 rounded-full text-xs">
                  {post.category}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={closePost}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        
        <div className="p-6">
          <div className="prose max-w-none">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={index} className="text-lg font-bold text-gray-800 mt-6 mb-3">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                );
              } else if (paragraph.startsWith('- ')) {
                return (
                  <li key={index} className="ml-4 text-gray-700 mb-1">
                    {paragraph.substring(2)}
                  </li>
                );
              } else if (paragraph.includes('`')) {
                return (
                  <p key={index} className="text-gray-700 mb-4">
                    {paragraph.split('`').map((part, i) => 
                      i % 2 === 1 ? (
                        <code key={i} className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                          {part}
                        </code>
                      ) : part
                    )}
                  </p>
                );
              } else if (paragraph.trim()) {
                return (
                  <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>

          
          <div className="flex items-center justify-between mt-8 pt-6 border-t">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
                👍 Like
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
                💬 Comment
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
                📤 Share
              </button>
            </div>
            <button
              onClick={closePost}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      
      <BlogHeader />

      
      <SearchAndFilter />

      
      <main className="container mx-auto px-4 py-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center border">
            <div className="text-3xl font-bold text-black">{posts.length}</div>
            <div className="text-gray-600">Total Articles</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center border">
            <div className="text-3xl font-bold text-gray-700">{categories.length - 1}</div>
            <div className="text-gray-600">Categories</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center border">
            <div className="text-3xl font-bold text-gray-900">{filteredPosts.length}</div>
            <div className="text-gray-600">Showing</div>
          </div>
        </div>

        
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          </div>
          </footer>
           
      {selectedPost && <FullPostView post={selectedPost} />}
    </div>
  );
}
          