import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function Explaination({ explaination }) {
  const hasContent = explaination && explaination.trim().length > 0;
  return (
    <div
      className="w-full p-2 my-8 border border-gray-300 rounded-md bg-transparent text-md text-black font-mono "
      style={{ minHeight: "10rem" }}
    >
      {hasContent ? (
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {explaination}
        </ReactMarkdown>
      ) : (
        <span className="text-black">Explanation will appear here...</span>
      )}
    </div>
  );
}

export default Explaination;
