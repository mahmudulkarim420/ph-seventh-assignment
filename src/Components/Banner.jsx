import React from 'react';
import bgImg from '../assets/vector1.png';

const Banner = ({ tickets, resolvedCount }) => {
  const inProgressCount = tickets.filter(
    (ticket) => ticket.status === 'In Progress'
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-4 my-12 grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="relative rounded-md p-7 text-white h-[250px] bg-gradient-to-br from-[#5628ba] to-[#a065ff] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="font-bold text-[20px]">In-Progress</h2>
        <p className="font-bold text-[40px]">{inProgressCount}</p>
        <div
          style={{
            backgroundImage: `url(${bgImg})`,
            backgroundSize: '300px',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'left center',
          }}
          className="absolute inset-0"
        />
        <div
          style={{
            backgroundImage: `url(${bgImg})`,
            backgroundSize: '300px',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right center',
            transform: 'scaleX(-1)',
          }}
          className="absolute top-0 bottom-0 right-0 w-[300px]"
        />
      </div>

      <div className="relative rounded-md p-7 text-white h-[250px] bg-gradient-to-br from-[#53CE68] to-[#01827B] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="font-bold text-[20px]">Resolved</h2>
        <p className="font-bold text-[40px]">{resolvedCount}</p>
        <div
          style={{
            backgroundImage: `url(${bgImg})`,
            backgroundSize: '300px',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'left center',
          }}
          className="absolute inset-0"
        />
        <div
          style={{
            backgroundImage: `url(${bgImg})`,
            backgroundSize: '300px',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right center',
            transform: 'scaleX(-1)',
          }}
          className="absolute top-0 bottom-0 right-0 w-[300px]"
        />
      </div>
    </div>
  );
};

export default Banner;
