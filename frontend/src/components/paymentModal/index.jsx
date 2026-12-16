import { useEffect } from "react";
import axiosInstance from "../../api/axiosInstance";
import { Modal, Button } from "react-bootstrap";

const PaymentModal = ({ show, onClose, onPaymentSuccess }) => {

    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);


    const handlePayment = async () => {

        try {
            const token = localStorage.getItem("token");

            const response = await axiosInstance.post(
                "/api/payment/create-order",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            const order = response.data.order;
            const options = {

                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "RAHASYA",
                description: "Chapter 2 - The Ritual Room",
                order_id: order.id,
                handler: function (response) {
                    console.log(
                        "Payment successful:",
                        response
                    );
                    onPaymentSuccess();

                    localStorage.setItem(
                        "chapter2Unlocked",
                        "true"
                    );

                    navigate("/game/chapter2");

                },

                prefill: {
                    name: "",
                    email: "",
                },

                theme: {
                    color: "#5c0202",
                },

            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (error) {
            console.log(
                "Payment error:",
                error
            );
        }
    };

    return (
        <Modal
            show={show}
            onHide={onClose}
            centered
        >
            <Modal.Header closeButton>

                <Modal.Title>
                    Unlock Chapter 2
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                <p>
                    Unlock <strong>The Ritual Room</strong>
                </p>

                <p>
                    Complete Chapter 1 or unlock Chapter 2
                    instantly by making a payment.
                </p>

                <h3>
                    ₹99
                </h3>

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={onClose}
                >
                    Cancel
                </Button>


                <Button
                    variant="danger"
                    onClick={handlePayment}
                >
                    Pay ₹99 & Unlock
                </Button>

            </Modal.Footer>

        </Modal>
    );
};

export default PaymentModal;