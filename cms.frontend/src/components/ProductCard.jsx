import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ProductCard({ product }) {
    const navigate = useNavigate();
    // Hàm định dạng tiền tệ chuẩn Việt Nam (Ví dụ: 450000 -> 450.000 ₫)
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(value);
    };

    const buyNow = () => {

        localStorage.removeItem("checkoutProduct");

        localStorage.setItem(
            "checkoutProduct",
            JSON.stringify([
                {
                    ...product,
                    quantity: 1
                }
            ])
        );

        navigate("/checkout");
    };
    // Nếu không có dữ liệu product truyền vào, trả về khung trống để tránh lỗi crash web
    if (!product) return null;
    const API_URL = "https://localhost:7072";
    const addToCart = () => {

        let cart =
            JSON.parse(localStorage.getItem('cart')) || [];

        const existingItem = cart.find(
            item => item.id === product.id
        );

        if (existingItem) {
            existingItem.quantity += 1;
        }
        else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        localStorage.setItem(
            'cart',
            JSON.stringify(cart)
        );

        alert('Đã thêm vào giỏ hàng');
    };
    return (
        <div
            className="card h-100 border-0 shadow-sm"
            style={{
                borderRadius: '15px',
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                transition: 'transform 0.3s'
            }}
        >
            {/* Vùng hiển thị ảnh sản phẩm */}
            <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                    src={`${API_URL}${product.imageUrl}`}
                    alt={product.name}
                    className="card-img-top"
                    style={{
                        height: '180px',
                        width: '100%',
                        objectFit: 'cover'
                    }}
                />
                {/* Nhãn gắn kèm nếu sản phẩm bán chạy */}
                {product.isBestSeller && (
                    <span
                        className="badge position-absolute text-white px-2 py-1"
                        style={{ top: '10px', left: '10px', backgroundColor: '#e63946', borderRadius: '4px', fontSize: '11px' }}
                    >
                        Bán chạy
                    </span>
                )}
            </div>

            {/* Vùng thông tin sản phẩm */}
            <div className="card-body d-flex flex-column p-3 text-left">
                {/* Tên sản phẩm giới hạn tối đa 2 dòng không bị tràn khung */}
                <h6
                    className="card-title font-weight-bold text-dark mb-2"
                    style={{
                        minHeight: '44px',
                        fontSize: '15px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}
                >
                    {product.name}
                </h6>

                {/* Giá tiền hiển thị màu đỏ nổi bật */}
                <p className="card-text font-weight-bold text-danger mb-3" style={{ fontSize: '16px' }}>
                    {formatCurrency(product.price)}
                </p>

                {/* Nút thao tác tương tác */}
                <div className="d-flex" style={{ gap: '8px', marginTop: 'auto' }}>
                    <Link
                        to={`/product/${product.id}`}
                        className="btn btn-outline-secondary btn-sm flex-grow-1 font-weight-bold"
                        style={{ borderRadius: '8px', fontSize: '13px' }}
                    >
                        Chi tiết
                    </Link>
                    <div className="d-flex flex-column gap-2">

                        <button
                            className="btn btn-outline-secondary"
                            onClick={addToCart}
                        >
                            Thêm giỏ hàng
                        </button>

                        <button
                            className="btn btn-success"
                            onClick={buyNow}
                        >
                            Mua ngay
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;