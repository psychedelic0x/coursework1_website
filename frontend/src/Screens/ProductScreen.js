import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { detailsProduct } from "../actions/productActions";
import { formatNPR } from "../utils/currency";

function ProductScreen(props) {
    const [qty, setQty] = useState(1);
    const productDetails = useSelector(state => state.productDetails);
    const { product, loading, error } = productDetails;
    const dispatch = useDispatch();

    useEffect(() => {
        window.scrollTo(0, 0)
        dispatch(detailsProduct(props.match.params.id));
        return () => {
            //
        };
    }, [dispatch, props.match.params.id]);

    const handleAddToCart = () => {
        props.history.push("/cart/" + props.match.params.id + "?qty=" + qty);
    };

    return (
        <div>
            <div className="back-to-result">
                <Link to="/">
                    <span className="material-icons">arrow_back</span>
                </Link>
            </div>
            {loading ? (
                <div>Loading...</div>
            ) : error ? (
                <div>{error}</div>
            ) : (
                <div className="details">
                    <div className="details-image">
                        <img src={product.image_url} alt="product"></img>
                    </div>
                    <div className="details-info">
                        <ul>
                            <li>
                                <h4>{product.brand || 'TrendThreads'}</h4>
                            </li>
                            <li>
                                <h1>{product.name}</h1>
                            </li>
                            <li>
                                {product.rating || 0} Stars ({product.numReviews || 0}{" "}
                                Reviews)
                            </li>
                            <li>
                                <b>{formatNPR(product.price)}</b>
                            </li>
                            <li>
                                <div>{product.description}</div>
                            </li>
                            <li>
                                Net Qty :
                                <select
                                    value={qty}
                                    onChange={e => {
                                        setQty(e.target.value);
                                    }}
                                >
                                    {[
                                        ...Array(product.stock || 0).keys()
                                    ].map(x => (
                                        <option key={x} value={x + 1}>
                                            {x + 1}
                                        </option>
                                    ))}
                                    }
                                </select>
                            </li>
                            <li>
                                {(product.stock || 0) > 0
                                    ? "In Stock"
                                    : "Unavailable"}
                            </li>
                            <li>
                                {(product.stock || 0) > 0 && (
                                    <button
                                        onClick={handleAddToCart}
                                        className="button"
                                    >
                                        Add to Cart
                                    </button>
                                )}
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}
export default ProductScreen;
