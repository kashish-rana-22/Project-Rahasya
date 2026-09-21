import * as Yup from "yup";

const feedbackSchema = Yup.object({
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Message is required"),
  rating: Yup.number().required("Rating is required")
});

export default feedbackSchema;