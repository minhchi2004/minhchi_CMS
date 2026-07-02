import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Header() {
    const location = useLocation();
    const navigate = useNavigate();

    const [keyword, setKeyword] = useState("");

    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const isActive = (path) =>
        location.pathname === path
            ? 'text-primary font-weight-bold'
            : 'text-dark';
    const searchProduct = () => {

        if (keyword.trim() === "") return;

        navigate(`/shop?keyword=${encodeURIComponent(keyword)}`);
    }

    return (
        <header className="bg-white shadow-sm sticky-top">

            {/* Topbar */}
            <div
                className="py-2 text-white"
                style={{
                    fontSize: '13px',
                    backgroundColor: '#1a1a1a'
                }}
            >
                <div className="container d-flex justify-content-between align-items-center">
                    <div>
                        <span className="mr-3">
                            <i className="fas fa-phone-alt mr-1"></i>
                            Hotline: 0988.888.888
                        </span>

                        <span>
                            <i className="fas fa-envelope mr-1"></i>
                            Email: support@luxeglasses.vn
                        </span>
                    </div>

                    <div>
                        <Link
                            to="/login"
                            className="text-white mr-3 text-decoration-none"
                        >
                            <i className="fas fa-user mr-1"></i>
                            Đăng nhập
                        </Link>

                        <Link
                            to="/register"
                            className="text-white text-decoration-none"
                        >
                            <i className="fas fa-user-plus mr-1"></i>
                            Đăng ký
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="py-3 border-bottom">
                <div className="container d-flex justify-content-between align-items-center">

                    {/* Logo */}
                    <Link to="/" className="text-decoration-none">
                        <h2
                            className="m-0 fw-bold"
                            style={{
                                color: '#222',
                                letterSpacing: '2px'
                            }}
                        >
                            Luxe<span style={{ color: '#c59d5f' }}>Glasses</span>
                        </h2>
                    </Link>

                    {/* Search */}
                    <form
                        className="input-group mx-4 d-none d-md-flex"
                        style={{ maxWidth: '500px' }}
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Tìm kính thời trang..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    searchProduct();
                                }
                            }}
                            style={{
                                borderRadius: '30px 0 0 30px'
                            }}
                        />

                        <div className="input-group-append">
                            <button
                                type="button"
                                onClick={searchProduct}
                                className="btn text-white"
                                style={{
                                    borderRadius: '0 30px 30px 0',
                                    backgroundColor: '#c59d5f'
                                }}
                            >
                                <i className="fas fa-search"></i>
                            </button>
                        </div>
                    </form>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        className="btn position-relative"
                        style={{
                            color: '#222',
                            fontSize: '24px'
                        }}
                    >
                        <i className="fas fa-shopping-bag"></i>

                        <span
                            className="badge badge-pill position-absolute"
                            style={{
                                top: '-5px',
                                right: '-5px',
                                backgroundColor: '#c59d5f',
                                color: '#fff'
                            }}
                        >
                            {totalQuantity}
                        </span>
                    </Link>
                </div>
            </div>

            {/* Menu */}
            <div className="bg-white py-2">
                <div className="container">
                    <nav className="navbar navbar-expand p-0">
                        <ul
                            className="navbar-nav d-flex flex-row"
                            style={{
                                gap: '30px',
                                listStyle: 'none'
                            }}
                        >
                            <li>
                                <Link
                                    to="/"
                                    className={`nav-link ${isActive('/')}`}
                                >
                                    Trang Chủ
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/shop"
                                    className={`nav-link ${isActive('/shop')}`}
                                >
                                    Kính Thời Trang
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/blog"
                                    className={`nav-link ${isActive('/blog')}`}
                                >
                                    Blog Mắt Kính
                                </Link>
                            </li>
                            <Link
                                className="nav-link"
                                to="/history"
                            >
                                Lịch sử mua hàng
                            </Link>
                        </ul>
                    </nav>
                </div>
            </div>

        </header>
    );
}

export default Header;