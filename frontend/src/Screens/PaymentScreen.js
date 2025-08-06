import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { savePayment } from "../actions/CartAction";
import CheckoutSteps from "../components/CheckoutSteps";

function PaymentScreen(props) {
    const [paymentMethod, setPaymentMethod] = useState("esewa");
    const dispatch = useDispatch();

    const submitHandler = e => {
        e.preventDefault();
        dispatch(savePayment({ paymentMethod }));
        props.history.push("placeorder");
    };

    return (
        <div>
            <CheckoutSteps step1 step2 step3></CheckoutSteps>
            <div className="form">
                <form onSubmit={submitHandler}>
                    <ul className="form-container">
                        <li>
                            <h2>Payment Method</h2>
                        </li>
                        <li>
                            <div className="payment-methods">
                                <div className="payment-method">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        id="esewa"
                                        value="esewa"
                                        checked={paymentMethod === "esewa"}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label htmlFor="esewa" className="payment-label">
                                        <div className="payment-logo esewa-logo">
                                            <span className="payment-icon"><span role="img" aria-label="green heart">💚</span></span>
                                            <span className="payment-name">eSewa</span>
                                        </div>
                                        <span className="payment-desc">Digital Wallet & Payment Gateway</span>
                                    </label>
                                </div>

                                <div className="payment-method">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        id="prabhupay"
                                        value="prabhupay"
                                        checked={paymentMethod === "prabhupay"}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label htmlFor="prabhupay" className="payment-label">
                                        <div className="payment-logo prabhupay-logo">
                                            <span className="payment-icon"><span role="img" aria-label="blue heart">💙</span></span>
                                            <span className="payment-name">Prabhu Pay</span>
                                        </div>
                                        <span className="payment-desc">Secure Digital Payment Solution</span>
                                    </label>
                                </div>

                                <div className="payment-method">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        id="khalti"
                                        value="khalti"
                                        checked={paymentMethod === "khalti"}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label htmlFor="khalti" className="payment-label">
                                        <div className="payment-logo khalti-logo">
                                            <span className="payment-icon"><span role="img" aria-label="purple heart">💜</span></span>
                                            <span className="payment-name">Khalti</span>
                                        </div>
                                        <span className="payment-desc">Digital Wallet & Mobile Banking</span>
                                    </label>
                                </div>

                                <div className="payment-method">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        id="connectips"
                                        value="connectips"
                                        checked={paymentMethod === "connectips"}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label htmlFor="connectips" className="payment-label">
                                        <div className="payment-logo connectips-logo">
                                            <span className="payment-icon"><span role="img" aria-label="yellow circle">🟡</span></span>
                                            <span className="payment-name">ConnectIPS</span>
                                        </div>
                                        <span className="payment-desc">Nepal's National Payment Switch</span>
                                    </label>
                                </div>

                                <div className="payment-method">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        id="cashondelivery"
                                        value="cashondelivery"
                                        checked={paymentMethod === "cashondelivery"}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label htmlFor="cashondelivery" className="payment-label">
                                        <div className="payment-logo cod-logo">
                                            <span className="payment-icon"><span role="img" aria-label="money">💵</span></span>
                                            <span className="payment-name">Cash on Delivery</span>
                                        </div>
                                        <span className="payment-desc">Pay when you receive your order</span>
                                    </label>
                                </div>
                            </div>
                        </li>

                        <li>
                            <button type="submit" className="button primary">
                                Continue
                            </button>
                        </li>
                    </ul>
                </form>
            </div>
        </div>
    );
}
export default PaymentScreen;
