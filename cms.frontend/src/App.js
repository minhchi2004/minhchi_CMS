import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/index';
import ProductDetail from './pages/home/ProductDetail';
import Shop from './pages/home/Shop';
import Blog from './pages/home/Blog';
import Cart from './pages/home/Cart';
import Checkout from './pages/home/Checkout';
import Login from './pages/home/Login';
import Register from './pages/home/Register';
import Success from './pages/home/Success';
import History from "./pages/History/History";

// Các trang khác (Shop, Cart, Checkout...) import t??ng t? khi phát tri?n ti?p

function App() {
    return (
        <Router>
            <div className="d-flex flex-column min-vh-100 bg-light" style={{ fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
                <main className="flex-grow-1">
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route
                            path="/product/:id"
                            element={<ProductDetail />}
                        />
                        {/* C?u hình các Route khác ? ?ây */}
                        <Route path="*" element={
                            <div className="container text-center py-5 my-5">
                                <img src="https://cdn-icons-png.flaticon.com/512/580/580185.png" alt="404" className="mb-4" style={{ width: '100px', opacity: 0.6 }} />
                                <h2 className="fw-bold text-secondary">404 - KHONG TIM THAY TRANG</h2>
                                <p className="text-muted">???ng d?n b?n truy c?p không t?n t?i trên h? th?ng.</p>
                                <a href="/" className="btn btn-dark btn-sm mt-2">Quay lại Trang Chủ</a>
                            </div>
                        } />
                        <Route path="/shop" element={<Shop />} />

                        <Route path="/blog" element={<Blog />} />

                        <Route path="/cart" element={<Cart />} />
                        <Route
                            path="/checkout"
                            element={<Checkout />}
                        />

                        <Route
                            path="/login"
                            element={<Login />}
                        />

                        <Route
                            path="/register"
                            element={<Register />}
                        />
                        <Route
                            path="/success"
                            element={<Success />}
                        />
                        <Route path="/history" element={<History />} />
                    </Routes>


                </main>
            </div>
        </Router>
    );
}

export default App;