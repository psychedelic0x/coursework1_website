import React, { useState, useRef, useEffect } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { signout } from '../actions/userAction';

const UserDropdown = ({ userInfo }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const dispatch = useDispatch();
    const history = useHistory();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSignout = () => {
        dispatch(signout());
        setIsOpen(false);
        history.push("/"); // Redirect to home after logout
    };

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    if (!userInfo) {
        return (
            <Link to="/signin" className="user-link">
                <span className="material-icons">login</span>
                <span className="user-text">Sign In</span>
            </Link>
        );
    }

    return (
        <div className="user-dropdown flipkart-style" ref={dropdownRef}>
            <button className="user-button" onClick={toggleDropdown} aria-haspopup="true" aria-expanded={isOpen}>
                <span className="material-icons user-icon">account_circle</span>
                <span className="user-name">{userInfo.name}</span>
                <span className="material-icons dropdown-arrow">
                    {isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                </span>
            </button>
            {isOpen && (
                <div className="dropdown-menu flipkart-dropdown-menu">
                    <div className="dropdown-header flipkart-dropdown-header">
                        <div className="greeting">Hello, <b>{userInfo.name}</b></div>
                        <div className="account-label">Account &amp; Lists</div>
                    </div>
                    <div className="dropdown-items flipkart-dropdown-items">
                        <Link to="/profile" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">person</span>
                            <span>Account</span>
                        </Link>
                        <Link to="/orders" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">shopping_bag</span>
                            <span>Orders</span>
                        </Link>
                        <Link to="/wishlist" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">favorite</span>
                            <span>Wishlist</span>
                        </Link>
                        <div className="dropdown-divider"></div>
                        <button className="dropdown-item logout-button prominent-logout" onClick={handleSignout}>
                            <span className="material-icons">logout</span>
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDropdown; 