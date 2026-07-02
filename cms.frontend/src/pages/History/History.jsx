import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function History() {

    const orders =
        JSON.parse(localStorage.getItem("orderHistory")) || [];

    return (
        <>
            <Header />

            <div className="container my-5">

                <h2 className="mb-4">
                    Lịch sử mua hàng
                </h2>

                {orders.length === 0 ? (

                    <div className="alert alert-info">
                        Bạn chưa có đơn hàng nào.
                    </div>

                ) : (

                    orders.map(order => (

                        <div
                            key={order.id}
                            className="card mb-4 shadow-sm"
                        >

                            <div className="card-header">

                                <strong>Mã đơn:</strong> {order.id}

                                <br />

                                <strong>Ngày mua:</strong> {order.orderDate}

                            </div>

                            <div className="card-body">

                                <p>

                                    <strong>Khách hàng:</strong>

                                    {" "}

                                    {order.customer}

                                </p>

                                <p>

                                    <strong>SĐT:</strong>

                                    {" "}

                                    {order.phone}

                                </p>

                                <p>

                                    <strong>Địa chỉ:</strong>

                                    {" "}

                                    {order.address}

                                </p>

                                <table className="table">

                                    <thead>

                                        <tr>

                                            <th>Sản phẩm</th>

                                            <th>SL</th>

                                            <th>Giá</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {order.items.map(item => (

                                            <tr key={item.id}>

                                                <td>{item.name}</td>

                                                <td>{item.quantity}</td>

                                                <td>

                                                    {item.price.toLocaleString()} đ

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                                <h5 className="text-danger">

                                    Tổng tiền:

                                    {" "}

                                    {order.total.toLocaleString()} đ

                                </h5>

                            </div>

                        </div>

                    ))

                )}

            </div>

            <Footer />
        </>
    );
}

export default History;