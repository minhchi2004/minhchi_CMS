import React from 'react';

function Footer() {
    return (
        <footer
            className="text-light pt-5 pb-3"
            style={{
                backgroundColor: '#1a1a1a',
                fontSize: '14px'
            }}
        >
            <div className="container">

                <div className="row border-bottom pb-4">

                    <div className="col-md-4 mb-4">
                        <h5
                            className="font-weight-bold mb-3"
                            style={{ color: '#c59d5f' }}
                        >
                            LuxeGlasses
                        </h5>

                        <p className="text-muted">
                            Chuyên cung cấp kính mắt thời trang cao cấp,
                            kính chống ánh sáng xanh, kính râm và các phụ kiện
                            thời trang chính hãng.
                        </p>
                    </div>

                    <div className="col-md-4 mb-4">
                        <h6 className="text-white mb-3">
                            CHÍNH SÁCH
                        </h6>

                        <ul className="list-unstyled">
                            <li>
                                <a
                                    href="/"
                                    className="text-muted text-decoration-none"
                                >
                                    Chính sách giao hàng
                                </a>
                            </li>

                            <li>
                                <a
                                    href="/"
                                    className="text-muted text-decoration-none"
                                >
                                    Chính sách đổi trả
                                </a>
                            </li>

                            <li>
                                <a
                                    href="/"
                                    className="text-muted text-decoration-none"
                                >
                                    Chính sách bảo hành
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="col-md-4 mb-4">
                        <h6 className="text-white mb-3">
                            LIÊN HỆ
                        </h6>

                        <p className="text-muted">
                            <i className="fas fa-map-marker-alt mr-2"></i>
                            123 Nguyễn Huệ, Quận 1, TP.HCM
                        </p>

                        <p className="text-muted">
                            <i className="fas fa-phone-alt mr-2"></i>
                            0988.888.888
                        </p>

                        <p className="text-muted">
                            <i className="fas fa-envelope mr-2"></i>
                            support@luxeglasses.vn
                        </p>
                    </div>

                </div>

                <div
                    className="text-center pt-3 text-muted"
                    style={{ fontSize: '13px' }}
                >
                    © {new Date().getFullYear()} LuxeGlasses.
                    All Rights Reserved.
                </div>

            </div>
        </footer>
    );
}

export default Footer;