import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

function Cart() {

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(cart);
    }, []);

    const removeItem = (id) => {
        const newCart = cartItems.filter(item => item.id !== id);

        setCartItems(newCart);

        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <>
            <Header />

            <div className="container my-5">
                <h2 className="mb-4">Giỏ hàng của bạn</h2>

                {cartItems.length === 0 ? (
                    <div className="alert alert-info">
                        Giỏ hàng đang trống.
                    </div>
                ) : (
                    <>
                        <table className="table table-bordered">
                            <thead>
                                <tr>
                                    <th>Ảnh</th>
                                    <th>Tên sản phẩm</th>
                                    <th>Giá</th>
                                    <th>Số lượng</th>
                                    <th>Thành tiền</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                {cartItems.map(item => (
                                    <tr key={item.id}>
                                        <td width="120">
                                            <img
                                                src={`https://localhost:7072${item.imageUrl}`}
                                                alt={item.name}
                                                width="80"
                                            />
                                        </td>

                                        <td>{item.name}</td>

                                        <td>
                                            {item.price.toLocaleString('vi-VN')} ₫
                                        </td>

                                        <td>{item.quantity}</td>

                                        <td>
                                            {(item.price * item.quantity)
                                                .toLocaleString('vi-VN')} ₫
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                Xóa
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="text-end">
                            <h4>
                                Tổng tiền:
                                <span className="text-danger ms-2">
                                    {totalPrice.toLocaleString('vi-VN')} ₫
                                </span>
                            </h4>
                        </div>
                    </>
                )}
            </div>

            <Footer />
        </>
    );
}

export default Cart;