const feedbackFields = [
  {
    name: "subject",
    type: "text",
    placeholder: "Enter subject",
  },
  {
    name: "message",
    type: "textarea",
    placeholder: "Write your feedback...",
  },
  {
    name: "rating",
    type: "select",
    options: [
      { value: "", label: "Select Rating" },
      { value: 1, label: "⭐" },
      { value: 2, label: "⭐⭐" },
      { value: 3, label: "⭐⭐⭐" },
      { value: 4, label: "⭐⭐⭐⭐" },
      { value: 5, label: "⭐⭐⭐⭐⭐" },
    ],
  },
];

export default feedbackFields;