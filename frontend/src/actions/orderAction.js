import {
    ORDER_CREATE_REQUEST,
    ORDER_CREATE_SUCCESS,
    ORDER_CREATE_FAIL,
    ORDER_DETAILS_REQUEST,
    ORDER_DETAILS_SUCCESS,
    ORDER_DETAILS_FAIL,
    ORDER_PAY_REQUEST,
    ORDER_PAY_SUCCESS,
    ORDER_PAY_FAIL,
    ORDER_MINE_LIST_REQUEST,
    ORDER_MINE_LIST_SUCCESS,
    ORDER_MINE_LIST_FAIL,
} from "../constants/orderConstants";
import api from "../api";

const createOrder = (orderData) => async (dispatch, getState) => {
    try {
        dispatch({ type: ORDER_CREATE_REQUEST, payload: orderData });
        const {
            userSignin: { userInfo },
        } = getState();
        const {
            data: { data: order },
        } = await api.post("/orders", orderData, {
            headers: {
                Authorization: " Bearer " + userInfo.token,
            },
        });
        dispatch({ type: ORDER_CREATE_SUCCESS, payload: order });
    } catch (error) {
        const message =
            error.response && error.response.data.message
                ? error.response.data.message
                : error.message;
        dispatch({ type: ORDER_CREATE_FAIL, payload: message });
    }
};

const detailsOrder = (orderId) => async (dispatch, getState) => {
    try {
        dispatch({ type: ORDER_DETAILS_REQUEST, payload: orderId });
        const {
            userSignin: { userInfo },
        } = getState();
        const { data } = await api.get("/orders/" + orderId, {
            headers: { Authorization: " Bearer " + userInfo.token },
        });
        dispatch({ type: ORDER_DETAILS_SUCCESS, payload: data });
    } catch (error) {
        dispatch({
            type: ORDER_DETAILS_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
    }
};

const payOrder = (order, paymentResult) => async (
    dispatch,
    getState
) => {
    try {
        dispatch({ type: ORDER_PAY_REQUEST, payload: { order, paymentResult } });
        const {
            userSignin: { userInfo },
        } = getState();
        const { data } = await api.put(
            "/orders/" + order._id + "/pay",
            paymentResult,
            {
                headers: { Authorization: " Bearer " + userInfo.token },
            }
        );
        dispatch({ type: ORDER_PAY_SUCCESS, payload: data });
    } catch (error) {
        const message =
            error.response && error.response.data.message
                ? error.response.data.message
                : error.message;
        dispatch({ type: ORDER_PAY_FAIL, payload: message });
    }
};

const listOrderMine = () => async (dispatch, getState) => {
    try {
        dispatch({ type: ORDER_MINE_LIST_REQUEST });
        const {
            userSignin: { userInfo },
        } = getState();
        const { data } = await api.get("/orders/mine", {
            headers: {
                Authorization: " Bearer " + userInfo.token,
            },
        });
        dispatch({ type: ORDER_MINE_LIST_SUCCESS, payload: data });
    } catch (error) {
        dispatch({
            type: ORDER_MINE_LIST_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
    }
};

export { createOrder, detailsOrder, payOrder, listOrderMine }; 