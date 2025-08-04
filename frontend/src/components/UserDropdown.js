import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { signout } from '../actions/userAction';

const UserDropdown = ({ userInfo }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const dispatch = useDispatch();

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
        <div className="user-dropdown" ref={dropdownRef}>
            <button className="user-button" onClick={toggleDropdown}>
                <span className="material-icons">account_circle</span>
                <span className="user-name">{userInfo.name}</span>
                <span className="material-icons dropdown-arrow">
                    {isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                </span>
            </button>
            
            {isOpen && (
                <div className="dropdown-menu">
                    <div className="dropdown-header">
                        <div className="user-info">
                            <span className="material-icons user-avatar">account_circle</span>
                            <div className="user-details">
                                <div className="user-name">{userInfo.name}</div>
                                <div className="user-email">{userInfo.email}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="dropdown-items">
                        <Link to="/profile" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">😊</span>
                            <span>Manage My Account</span>
                        </Link>
                        
                        <Link to="/orders" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">📦</span>
                            <span>My Orders</span>
                        </Link>
                        
                        <Link to="/wishlist" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">❤️</span>
                            <span>My Wishlist & Followed Stores</span>
                        </Link>
                        
                        <Link to="/reviews" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">⭐</span>
                            <span>My Reviews</span>
                        </Link>
                        
                        <Link to="/returns" className="dropdown-item" onClick={() => setIsOpen(false)}>
                            <span className="material-icons">❌</span>
                            <span>My Returns & Cancellations</span>
                        </Link>
                        
                        <div className="dropdown-divider"></div>
                        
                        <button className="dropdown-item logout-button" onClick={handleSignout}>
                            <span className="material-icons">↩️</span>
                            <span>Log out</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDropdown; 