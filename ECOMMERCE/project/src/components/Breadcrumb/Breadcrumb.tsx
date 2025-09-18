import React from "react";

const Breadcrumb: React.FC = () => {
  return (
    <nav className="bg-gray-100 py-2 px-4 rounded mb-4" aria-label="breadcrumb">
      <ol className="list-reset flex text-gray-700">
        <li className="font-semibold">Welcome</li>
      </ol>
    </nav>
  );
};

export default Breadcrumb;
