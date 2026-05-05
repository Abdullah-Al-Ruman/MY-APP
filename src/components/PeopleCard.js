import React from "react";

function PeopleCard({ person }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 text-center">
      <img
        src={person.picture.large}
        alt="profile"
        className="w-24 h-24 mx-auto rounded-full mb-4"
      />

      <h2 className="text-lg font-semibold">
        {person.name.first} {person.name.last}
      </h2>

      <p className="text-gray-500 text-sm">{person.email}</p>

      <p className="text-gray-600 mt-2">
        {person.location.city}, {person.location.country}
      </p>
    </div>
  );
}

export default PeopleCard;