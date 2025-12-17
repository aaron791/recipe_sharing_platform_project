"use client";
import { useRouter } from "next/navigation";
import React from "react";

const BearbeitenButton = ({ rezeptId }: { rezeptId: number }) => {
  const router = useRouter();

  const handleEditClick = () => {
    router.push(`/rezept/edit/${rezeptId}`);
  };

  return (
    <button
      className="flex-1 px-2 py-1 bg-blue-500 hover:bg-blue-700 text-white text-lg rounded-md flex items-center justify-center"
      onClick={handleEditClick}
    >
      ✏️
    </button>
  );
};

export default BearbeitenButton;
