import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    // Nếu có checkoutProduct thì ưu tiên dùng nó
    const checkoutProduct = JSON.parse(localStorage.getItem("checkoutProduct"));
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartItems = checkoutProduct || cart;

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleOrder = async () => {

        if (!fullName || !phone || !address) {
            alert("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        try {

            const response = await fetch(
                "https://localhost:7072/api/orders/create",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        fullName,
                        email,
                        phone,
                        address,
                        items: cartItems
                    })
                }
            );

            if (response.ok) {

                // Nếu là Mua ngay
                if (checkoutProduct) {

                    let cart = JSON.parse(localStorage.getItem("cart")) || [];

                    cart = cart.filter(item => item.id !== checkoutProduct[0].id);

                    localStorage.setItem("cart", JSON.stringify(cart));

                    localStorage.removeItem("checkoutProduct");
                }
                else {

                    // Nếu thanh toán từ giỏ hàng
                    localStorage.removeItem("cart");
                }
                // Lấy lịch sử cũ
                const history =
                    JSON.parse(localStorage.getItem("orderHistory")) || [];

                // Tạo đơn hàng mới
                const newOrder = {
                    id: Date.now(),
                    orderDate: new Date().toLocaleString("vi-VN"),
                    customer: fullName,
                    phone: phone,
                    address: address,
                    total: total,
                    items: cartItems
                };

                // Thêm vào đầu danh sách
                history.unshift(newOrder);

                // Lưu lại
                localStorage.setItem(
                    "orderHistory",
                    JSON.stringify(history)
                );

                navigate("/success");

            }
            else {
                const error = await response.text();
                console.log("Server Error:", error);
                alert(error);
            }

        }
        catch (error) {
            console.log(error);
            alert("Không kết nối được server");
        }

    };

    return (
        <>
            <Header />

            <div className="container my-5">

                <h3 className="fw-bold mb-4">
                    Thanh Toán Đơn Hàng
                </h3>

                <div className="row">

                    <div className="col-md-8">

                        <div className="card p-4">

                            <h5>Thông tin khách hàng</h5>

                            <input
                                className="form-control mb-3"
                                placeholder="Họ và tên"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                            <input
                                className="form-control mb-3"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <input
                                className="form-control mb-3"
                                placeholder="Số điện thoại"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />

                            <textarea
                                className="form-control mb-3"
                                rows="3"
                                placeholder="Địa chỉ giao hàng"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />

                            <button
                                className="btn btn-success"
                                onClick={handleOrder}
                            >
                                Đặt Hàng
                            </button>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card p-4">

                            <h5>Chi tiết đơn hàng</h5>

                            {cartItems.map(item => (

                                <div
                                    key={item.id}
                                    className="d-flex justify-content-between mb-2"
                                >
                                    <span>
                                        {item.name} x {item.quantity}
                                    </span>

                                    <span>
                                        {(item.price * item.quantity).toLocaleString()} đ
                                    </span>
                                </div>

                            ))}

                            <hr />

                            <h5 className="text-danger">
                                Tổng: {total.toLocaleString()} đ
                            </h5>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Checkout;