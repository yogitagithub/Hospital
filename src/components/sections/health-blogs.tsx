"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

interface BlogData {
  id: number;
  title: string;
  image_url: string;
  link?: string;
}

const HealthBlogs = () => {
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch blogs:", err);
        setLoading(false);
      });
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  if (loading && blogs.length === 0) return null;

  return (
    <section className="bg-white py-[20px] pb-[40px]">
      <div className="container max-w-[1200px] mx-auto px-4 lg:px-0">
        <div className="flex justify-between items-center mb-[15px]">
          <h2 className="text-[20px] font-bold text-[#333333]">Health Blogs</h2>
          <a
            href="#/healthhub/"
            className="text-[17px] font-medium text-[#444444] flex items-center transition-all duration-300"
          >
            View all <ChevronRight className="ml-1 w-[20px] h-[20px] text-[#444444]" />
          </a>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-[12px] overflow-x-auto pb-[15px] scrollbar-hide -mx-4 px-4 touch-pan-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {blogs.map((blog) => (
            <a
              key={blog.id}
              href={blog.link || "#"}
              className="flex-shrink-0 w-[165px] group"
            >
              <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_3px_12px_rgba(0,0,0,0.08)]">
                <div className="relative w-full aspect-[1.3] overflow-hidden rounded-t-[20px]">
                  <Image
                    src={blog.image_url || "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070&auto=format&fit=crop"}
                    alt={blog.title}
                    fill
                    className="object-cover"
                    sizes="165px"
                  />
                </div>
                <div className="py-[12px] px-[8px] text-center min-h-[54px] flex items-center justify-center">
                  <h3 className="text-[14.5px] font-bold text-[#004A61] leading-[1.2] line-clamp-1">
                    {blog.title}
                  </h3>
                </div>
              </div>
            </a>
          ))}
          {!loading && blogs.length === 0 && (
            <p className="text-gray-500">No blogs found.</p>
          )}
        </div>

        {/* Custom Progress Bar */}
        <div className="mt-2 flex justify-center">
          <div className="w-[32px] h-[3.5px] bg-[#E8E8E8] rounded-full overflow-hidden relative">
            <div 
              className="absolute h-full bg-[#11799B] transition-all duration-100 ease-out"
              style={{ 
                width: '12px',
                left: `${(scrollProgress / 100) * (32 - 12)}px`
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthBlogs;
