import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../actions/orderAction";
import CheckoutSteps from "../components/CheckoutSteps";
import { formatNPR } from "../utils/currency";
import { Link } from "react-router-dom";

function PlaceOrderScreen(props) {
    const cart = useSelector(state => state.cart);
    const orderCreate = useSelector(state => state.orderCreate);
    const { loading, success, error, order } = orderCreate;

    const { cartItems, payment, shipping } = cart;
    if (!shipping.address) {
        props.history.push("shipping");
    }
    if (!payment.paymentMethod) {
        props.history.push("payment");
    }
    useEffect(() => {
        if (success && order && order._id) {
            props.history.push("/order/" + order._id);
        }
    }, [success, props.history, order]);

    const toPrice = num => Number(num.toFixed(2));
    cart.itemsPrice = toPrice(
        cartItems.reduce((a, c) => a + c.qty * c.price, 0)
    );
    cart.shippingPrice = cart.itemsPrice > 100 ? toPrice(0) : toPrice(10);
    cart.taxPrice = toPrice(0.15 * cart.itemsPrice);
    cart.totalPrice = cart.itemsPrice + cart.shippingPrice + cart.taxPrice;

    const placeOrderHandler = () => {
        dispatch(
            createOrder({
                orderItems: cartItems,
                address: shipping.address,
                city: shipping.city,
                postalCode: shipping.postalCode,
                country: shipping.country,
                paymentMethod: payment.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice
            })
        );
    };

    const dispatch = useDispatch();

    return (
        <div>
            <CheckoutSteps step1 step2 step3 step4></CheckoutSteps>
            <div className="placeorder">
                <div className="placeorder-info">
                    <div>
                        <h3>Shipping</h3>
                        <div>
                            {shipping.address}, {shipping.city}, {shipping.postalCode}, {shipping.country}
                        </div>
                    </div>
                    <div>
                        <h3>Payment</h3>
                        <div>Payment Method : {payment.paymentMethod}</div>
                    </div>
                    <div>
                        <ul className="cart-list-container">
                            <li>
                                <h3>Shopping Cart</h3>
                                <div>Price</div>
                            </li>
                            {cartItems.length === 0 ? (
                                <div>Cart is empty</div>
                            ) : (
                                cartItems.map(item => (
                                    <li key={item.id}>
                                        <div className="cart-image">
                                            <img src={item.image_url} alt={item.name} />
                                        </div>
                                        <div className="cart-name">
                                            <div>
                                                <Link to={"/product/" + item.id}>{item.name}</Link>
                                            </div>
                                            <div>Qty: {item.qty}</div>
                                        </div>
                                        <div className="cart-price">{formatNPR(item.price)}</div>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>
                <div className="placeorder-action">
                    <ul>
                        <li>
                            <button
                                className="button primary full-width"
                                onClick={placeOrderHandler}
                            >
                                Place Order
                            </button>
                        </li>
                        <li>
                            <h3>Order Summary</h3>
                        </li>
                        <li>
                            <div>Items</div>
                            <div>{formatNPR(cart.itemsPrice)}</div>
                        </li>
                        <li>
                            <div>Shipping</div>
                            <div>{formatNPR(cart.shippingPrice)}</div>
                        </li>
                        <li>
                            <div>Tax</div>
                            <div>{formatNPR(cart.taxPrice)}</div>
                        </li>
                        <li>
                            <div>Order Total</div>
                            <div>{formatNPR(cart.totalPrice)}</div>
                        </li>
                        <li>
                            {loading && <div>Loading...</div>}
                            {error && <div>{error}</div>}
                            {!loading && success && !order && <div>Order creation failed. Please try again.</div>}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default PlaceOrderScreen;
