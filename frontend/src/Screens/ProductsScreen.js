import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../actions/productActions";
import { formatNPR } from "../utils/currency";

function ProductsScreen(props) {
    const [searchKeyword, setSearchKeyword] = useState("");
    const [sortOrder, setSortOrder] = useState("");
    const category = props.match.params.category;
    const productList = useSelector(state => state.productList);
    const { products, loading, error } = productList;
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(listProducts(category));
        return () => {
            //
        };
    }, [category, dispatch]);

    const submitHandler = e => {
        e.preventDefault();
        dispatch(listProducts(category, searchKeyword, sortOrder));
    };

    const sortHandler = e => {
        setSortOrder(e.target.value);
        dispatch(listProducts(category, searchKeyword, e.target.value));
    };

    return (
        <div className="content">
            <div className="main">
                <div className="products">
                    <ul className="products">
                        <li>
                            <h3>Products</h3>
                        </li>
                        <li>
                            <label>Search</label>
                            <input
                                name="searchKeyword"
                                onChange={e => setSearchKeyword(e.target.value)}
                            />
                            <button type="submit" onClick={submitHandler}>
                                Search
                            </button>
                        </li>
                        <li>
                            <label>Order</label>
                            <select name="order" onChange={sortHandler}>
                                <option value="">Newest</option>
                                <option value="lowest">Lowest</option>
                                <option value="highest">Highest</option>
                            </select>
                        </li>
                        <li>
                            {loading ? (
                                <div>Loading...</div>
                            ) : error ? (
                                <div>{error}</div>
                            ) : (
                                <ul className="products">
                                    {products.map(product => (
                                        <li key={product.id}>
                                            <div className="product">
                                                <img
                                                    className="product-image"
                                                    src={product.image_url}
                                                    alt="product"
                                                />
                                                <div className="product-name">
                                                    <a href={"/product/" + product.id}>
                                                        {product.name}
                                                    </a>
                                                </div>
                                                <div className="product-brand">{product.brand}</div>
                                                <div className="product-price">{formatNPR(product.price)}</div>
                                                <div className="product-rating">
                                                    {product.rating} Stars ({product.numReviews} Reviews)
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
export default ProductsScreen;
