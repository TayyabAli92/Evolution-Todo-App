"use client";

import { useState } from "react";

interface CategorySelectorProps {
  selectedCategoryId?: string;
  onSelect: (categoryId: string | undefined) => void;
  categories: Array<{ id: string; name: string; color: string }>;
}

export default function CategorySelector({
  selectedCategoryId,
  onSelect,
  categories
}: CategorySelectorProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSelect = (categoryId: string | undefined) => {
    onSelect(categoryId);
    setIsExpanded(false); // Close dropdown after selection
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          padding: "8px 12px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          backgroundColor: "#fff",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}
      >
        {selectedCategoryId ? (
          <>
            <span
              style={{
                display: "inline-block",
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: categories.find(c => c.id === selectedCategoryId)?.color || "#ccc"
              }}
            ></span>
            {categories.find(c => c.id === selectedCategoryId)?.name}
          </>
        ) : (
          "Select Category"
        )}
        <span style={{ marginLeft: "auto" }}>▼</span>
      </button>

      {isExpanded && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 10,
            backgroundColor: "#fff",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            maxHeight: "200px",
            overflowY: "auto"
          }}
        >
          <div
            onClick={() => handleSelect(undefined)}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              borderBottom: "1px solid #eee"
            }}
          >
            No Category
          </div>
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleSelect(category.id)}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                ...(selectedCategoryId === category.id
                  ? { backgroundColor: "#f0f0f0" }
                  : {})
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: category.color
                }}
              ></span>
              {category.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}