import { useFormik } from "formik";
import axiosInstance from "../../api/axiosInstance";
import FormField from "../../components/formField";
import feedbackFields from "./field";
import feedbackSchema from "./validation";
import BackButton from "../../components/backButton"
import { showSuccess,showError } from "../../utils/toast";

import "../../styles/feedback.css";

const FeedbackScreen = () => {
    const formik = useFormik({
        initialValues: {
            subject: "",
            message: "",
            rating:""
        },
        validationSchema: feedbackSchema,

        onSubmit: async (values, { resetForm }) => {
            try {

                const token = localStorage.getItem("token");
                const res = await axiosInstance.post(
                    "/api/game/feedback",
                    values,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                showSuccess(res.data.message);
                resetForm();

            } catch (error) {
                console.log(error.response?.data || error);
            }
        },
    });

    return (
        <div className="feedback-container">
            <BackButton/>
            <div className="feedback-card">
                <h2>Share Your Feedback</h2>
                <p>
                    We'd love to hear about your experience with the game.
                </p>
                <form onSubmit={formik.handleSubmit}>
                    {feedbackFields.map((field) => (
                        <FormField
                            key={field.name}
                            field={field}
                            formik={formik}
                        />
                    ))}

                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        Submit Feedback
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FeedbackScreen;