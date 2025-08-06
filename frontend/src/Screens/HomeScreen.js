import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../actions/productActions";
import { formatNPR } from "../utils/currency";

import Corousel from "../components/Corousel";

function HomeScreen(props) {
    const productList = useSelector(state => state.productList);
    const { products, loading, error } = productList;
    const dispatch = useDispatch();

    useEffect(() => {
        window.scrollTo(0, 0);
        dispatch(listProducts());
        return () => {
        };
    }, [dispatch]);

    return (
        <div>
            <Corousel />
            {loading ? (
                <div>loading...</div>
            ) : error ? (
                <div>{error}</div>
            ) : (
                <ul className="products">
                    {products.map(product => (
                        <li key={product.id}>
                            <div className="product">
                                <Link to={"/product/" + product.id}>
                                    <img
                                        className="product-image"
                                        src={product.image_url}
                                        alt="product"
                                    />
                                </Link>
                                <Link to={"/product/" + product.id}>
                                    <div className="product-name">
                                        {product.name}
                                    </div>
                                </Link>
                                <div className="product-brand">
                                    {product.brand || 'TrendThreads'}
                                </div>
                                <div className="product-price">
                                    {formatNPR(product.price)}
                                </div>
                                <div className="product-rating">
                                    {/* {product.rating} Stars ({product.numReviews} Reviews) */}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default HomeScreen;
