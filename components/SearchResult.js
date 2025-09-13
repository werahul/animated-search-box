import React from "react";
import { FaUserCircle, FaFolder, FaFileAlt } from "react-icons/fa";

const icons = {
  person: <FaUserCircle className="text-pink-600 w-7 h-7" />,
  folder: <FaFolder className="text-gray-500 w-7 h-7" />,
  file: <FaFileAlt className="text-blue-500 w-7 h-7" />,
};

function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "ig");
  return text.split(regex).map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-yellow-200 text-black rounded">{part}</mark>
    ) : (
      part
    )
  );
}

export default function SearchResult({ item, query }) {
  return (
    <div className="flex items-center gap-3 py-2 px-2 rounded hover:bg-gray-50 cursor-pointer">
      <span className="w-8 h-8 flex items-center justify-center">{icons[item.type]}</span>
      <div className="flex-1">
        <div className="font-medium">
          {highlight(item.name, query)}
          {item.info && (
            <span className="ml-2 text-xs text-gray-400">{item.info}</span>
          )}
        </div>
        <div className="text-xs text-gray-500">
          {item.status || item.location}
          {item.edited && (
            <span className="ml-2 text-gray-400">• Edited {item.edited}</span>
          )}
        </div>
      </div>
    </div>
  );
}