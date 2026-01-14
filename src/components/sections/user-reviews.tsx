import React from 'react';
import { ThumbsUp, Star } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  comment: string;
  ratingLabel: string;
  stars: number;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Irfan Muddassir",
    comment: "It is really good initiative to connect with health care personals. If you feel a need for help then helpline is there to take care of it. overall very good experience.",
    ratingLabel: "Good",
    stars: 5,
  },
  {
    id: 2,
    name: "Umair Ali",
    comment: "I got late on my appointment, but after 10 minutes, the doctor called me and prescribed medicines, which is far better than appointing physically and waiting!",
    ratingLabel: "Good",
    stars: 4,
  },
  {
    id: 3,
    name: "Misbah Khan",
    comment: "My first appointment today.It was a very smooth experience and the skin specialist was very helpful and professional experiences so far facility is also very good.",
    ratingLabel: "Satisfied",
    stars: 5,
  }
];

const UserReviews: React.FC = () => {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto max-w-[1200px] px-4">
        <h2 className="text-[22px] font-bold text-[#333333] mb-6 leading-[1.4]">
          MediHelp Users
        </h2>

        <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="flex flex-col min-w-[280px] bg-white rounded-[8px] border border-[#e5e7eb] shadow-[0_2px_10px_rgba(0,0,0,0.05)] overflow-hidden transition-all duration-200 hover:shadow-md h-full"
            >
              {/* Card Content */}
              <div className="p-5 flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#e0f2f3]">
                    <ThumbsUp className="w-3.5 h-3.5 text-[#01a4b7] fill-[#01a4b7]" />
                  </div>
                  <h4 className="text-[16px] font-bold text-[#333333]">
                    {review.name}
                  </h4>
                </div>
                <p className="text-[14px] text-[#666666] leading-[1.6] line-clamp-5">
                  {review.comment}
                </p>
              </div>

              {/* Card Footer */}
              <div className="bg-[#FEF5ED] px-4 py-2.5 flex justify-between items-center mt-auto border-t border-[#e5e7eb]/50">
                <span className="text-[14px] font-medium text-[#333333]">
                  {review.ratingLabel}
                </span>
                <div className="flex items-center gap-[2px]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-[14px] h-[14px] ${
                        i < review.stars 
                          ? "fill-[#f1c40f] text-[#f1c40f]" 
                          : "fill-[#d1d5db] text-[#d1d5db]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default UserReviews;