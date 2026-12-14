import { useState } from "react";

export function usePostForm() {
  const [fields, setFields] = useState({ location: "", caption: "" });
  const [selectedTags, setSelectedTags] = useState([]);

  function updateField(event) {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  function toggleTag(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  return { fields, selectedTags, updateField, toggleTag };
}
