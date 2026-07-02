import React from 'react';

function HeroBanner() {
    return (
        <section style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)',
            padding: '80px 0',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <span className="badge mb-3 px-3 py-2 text-white" style={{ backgroundColor: '#11CAA0', fontSize: '12px', borderRadius: '20px' }}>NEW COLLECTION 2026</span>
                        <h1 className="display-4 font-weight-bold mb-3" style={{ color: '#005088', lineHeight: '1.2' }}>
                            Xu Hướng Thời Trang<br />Công Sở Hiện Đại
                        </h1>
                        <p className="lead text-muted mb-4" style={{ fontSize: '16px' }}>
                            Khám phá ngay những mẫu đầm dạ hội sang trọng và áo sơ mi lụa Premium được thiết kế độc quyền nâng tầm phong cách của bạn.
                        </p>
                        <a href="/shop" className="btn btn-lg text-white font-weight-bold px-4 py-3 shadow" style={{ backgroundColor: '#005088', borderRadius: '30px', fontSize: '16px', transition: 'all 0.3s' }}>
                            MUA NGAY <i className="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    <div className="col-md-6 d-none d-md-block text-center">
                        {/* Bạn có thể thay đường dẫn ảnh thời trang của bạn vào đây */}
                        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80"
                            alt="Fashion Hero"
                            className="img-fluid rounded shadow-lg"
                            style={{ maxWidth: '85%', transform: 'rotate(2deg)' }} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroBanner;