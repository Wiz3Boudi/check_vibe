import { useState } from "react";

export function usePostForm() {
  const [fields, setFields] = useState({ location: "", caption: "" });
  const [selectedTag, setSelectedTag] = useState([]);
  console.log(fields)

  function updateField(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  function toggleTag(tag) {
    setSelectedTag((prev) =>
      prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag],
    );
  }

  return { fields, selectedTag, updateField, toggleTag };
}
