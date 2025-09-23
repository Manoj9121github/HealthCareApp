import React from 'react';

// Sample client data
const clientsData = [
  {
    id: 1,
    name: "Alice Johnson",
    feedback: "Healthify made booking appointments so easy! Highly recommended.",
    avatar: "https://i.pravatar.cc/100?img=32"
  },
  {
    id: 2,
    name: "Mark Thompson",
    feedback: "Professional doctors and friendly staff. Love the experience!",
    avatar: "https://i.pravatar.cc/100?img=12"
  },
  {
    id: 3,
    name: "Sophia Lee",
    feedback: "Quick, easy, and reliable. Healthify is my go-to health platform.",
    avatar: "https://i.pravatar.cc/100?img=45"
  },
  {
    id: 4,
    name: "David Brown",
    feedback: "The interface is smooth and the doctors are great. Two thumbs up!",
    avatar: "https://i.pravatar.cc/100?img=8"
  },
];

const Clients = () => {
  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Our Happy Clients
      </h1>
      <p className="text-center text-blue-500 mb-8">
        See what our clients have to say about Healthify
      </p>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clientsData.map(client => (
          <div
            key={client.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 flex flex-col items-center text-center"
          >
            <img
              src={client.avatar}
              alt={client.name}
              className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-blue-200"
            />
            <h2 className="text-lg font-semibold text-blue-700 mb-2">{client.name}</h2>
            <p className="text-gray-600">{client.feedback}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Clients;
