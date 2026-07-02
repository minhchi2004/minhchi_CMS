import React from 'react';

function ProductCard({ product }) {
    // Hàm định dạng tiền tệ chuẩn Việt Nam theo yêu cầu của đồ án
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    return (
        <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden', transition: 'transform 0.3s' }}>
            <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img src={product.image} className="card-img-top" alt={product.name} style={{ height: '280px', objectFit: 'cover' }} />
                {product.isBestSeller && (
                    <span className="badge position-absolute text-white px-2 py-1" style={{ top: '10px', left: '10px', backgroundColor: '#e63946', borderRadius: '4px', fontSize: '11px' }}>Bán chạy</span>
                )}
            </div>
            <div className="card-body d-flex flex-column p-3">
                <h6 className="card-title font-weight-bold text-dark mb-2 text-truncate-2" style={{ minHeight: '44px', fontSize: '15px' }}>
                    {product.name}
                </h6>
                <p className="card-text font-weight-bold text-danger mb-3" style={{ fontSize: '16px' }}>
                    {formatCurrency(product.price)}
                </p>
                <div className="d-flex" style={{ gap: '8px' }}>
                    <a href={`/product/${product.id}`} className="btn btn-outline-secondary btn-sm flex-grow-1" style={{ borderRadius: '8px' }}>Chi tiết</a>
                    <button className="btn btn-sm text-white" style={{ backgroundColor: '#11CAA0', borderRadius: '8px' }}>
                        <i className="fas fa-shopping-cart"></i> Mua ngay
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;