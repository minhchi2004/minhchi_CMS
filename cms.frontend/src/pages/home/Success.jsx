import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

function Success() {
    return (
        <>
            <Header />

            <div className="container my-5 text-center">

                <div className="card shadow p-5">

                    <i
                        className="fas fa-check-circle text-success"
                        style={{ fontSize: "80px" }}
                    ></i>

                    <h2 className="mt-4 text-success">
                        Thanh toán thành công!
                    </h2>

                    <p className="text-muted mt-3">
                        Cảm ơn bạn đã mua hàng tại cửa hàng của chúng tôi.
                    </p>

                    <p className="text-muted">
                        Đơn hàng của bạn đang được xử lý.
                    </p>

                    <Link
                        to="/shop"
                        className="btn btn-success mt-4 me-3"
                    >
                        Tiếp tục mua sắm
                    </Link>

                    <Link
                        to="/"
                        className="btn btn-outline-dark mt-4 ms-3"
                    >
                        Về Trang Chủ
                    </Link>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Success;