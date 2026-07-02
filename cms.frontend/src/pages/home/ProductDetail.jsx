import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios
            .get("https://localhost:7072/api/Products")
            .then((response) => {

                const foundProduct = response.data.find(
                    p => p.id === Number(id)
                );

                setProduct(foundProduct);
            })
            .catch((error) => {
                console.log("Lỗi API:", error);
            });
    }, [id]);

    const addToCart = () => {

        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existProduct = cart.find(
            item => item.id === product.id
        );

        if (existProduct) {

            existProduct.quantity += 1;

        } else {

            cart.push({
                ...product,
                quantity: 1
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        alert('Đã thêm vào giỏ hàng!');
    };

    // Loading
    if (!product) {
        return (
            <>
                <Header />

                <div className="container text-center py-5">
                    <div className="spinner-border text-primary"></div>
                    <p className="mt-3">Đang tải dữ liệu sản phẩm...</p>
                </div>

                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />

            <div className="container my-5">

                <div className="row">

                    {/* Hình ảnh */}
                    <div className="col-md-5">
                        <div className="card border-0 shadow-sm p-3">
                            <img
                                src={`https://localhost:7072${product.imageUrl}`}
                                alt={product.name}
                                className="img-fluid rounded"
                                style={{
                                    height: "450px",
                                    objectFit: "cover"
                                }}
                            />
                        </div>
                    </div>

                    {/* Thông tin */}
                    <div className="col-md-7">

                        <h2 className="fw-bold mb-3">
                            {product.name}
                        </h2>

                        <h3 className="text-danger mb-4">
                            {product.price.toLocaleString("vi-VN")} ₫
                        </h3>

                        <p className="text-muted">
                            {product.description}
                        </p>

                        <hr />

                        <p>
                            <strong>Số lượng tồn:</strong>{" "}
                            {product.stockQuantity}
                        </p>

                        <p>
                            <strong>Danh mục:</strong>{" "}
                            {product.categoryName}
                        </p>

                        <div className="d-flex mt-4" style={{ gap: "15px" }}>
                            <button
                                className="btn btn-outline-primary px-4 py-2"
                                onClick={addToCart}
                            >
                                <i className="fas fa-shopping-cart me-2"></i>
                                Thêm vào giỏ
                            </button>

                            <button
                                className="btn btn-success px-4 py-2"
                                onClick={() =>
                                    alert("Chuyển sang trang thanh toán")
                                }
                            >
                                Mua ngay
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default ProductDetail;