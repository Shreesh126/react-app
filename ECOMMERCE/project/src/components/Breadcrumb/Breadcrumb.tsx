import React from "react";

const Breadcrumb: React.FC = () => {
  return (
    <nav className="bg-gray-100 py-2 px-4 rounded mb-4" aria-label="breadcrumb">
      <ol className="list-reset flex justify-center text-green-700">
        <li className="font-semibold" >Welcome to my Website </li>
      </ol>
    </nav>
  );
};

export default Breadcrumb;
