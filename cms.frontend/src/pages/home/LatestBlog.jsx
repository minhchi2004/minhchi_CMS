import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import blogService from '../../services/blogService';
const LatestBlog = () => {
    // 1. Khai báo State chứa mảng bài viết lấy từ SQL Server
    const [posts, setPosts] = useState([]);

    // Khai báo State quản lý trạng thái chờ (Loading) nhằm tối ưu trải nghiệm người dùng
    const [loading, setLoading] = useState(true);
    const API_URL = "https://localhost:7072";
    const navigate = useNavigate();
    // 2. Sử dụng useEffect để kiểm soát vòng đời gọi dữ liệu
    useEffect(() => {
        // Viết hàm bất đồng bộ để đợi dữ liệu từ Server truyền về
        const fetchPosts = async () => {
            try {
                setLoading(true); // Bắt đầu tải

                // Gọi sang lớp Service để kích hoạt Axios lấy dữ liệu JSON
                const data = await blogService.getAllPosts();

                // Nạp cục dữ liệu JSON vừa lấy vào State 'posts'
                setPosts(data);
            } catch (error) {
                console.error("Quá trình kết nối API bài viết thất bại:", error);
            } finally {
                setLoading(false); // Kết thúc tải dữ liệu (Dù thành công hay thất bại)
            }
        };

        // Kích hoạt hàm thực thi
        fetchPosts();
    }, []); // Mảng rỗng [] ở đây cực kỳ quan trọng: Đảm bảo API chỉ gọi 1 LẦN DUY NHẤT khi mở trang

    // 3. Xử lý trạng thái hiển thị giao diện tạm thời
    if (loading) {
        return (
            <div className="text-center my-5">
                <div className="spinner-border text-info" role="status"></div>
                <p className="mt-2 text-muted">Đang kết nối Database lấy tin tức thời trang...</p>
            </div>
        );
    }

    // 4. Render giao diện HTML/Bootstrap khi đã có dữ liệu thành công
    return (
        <div className="my-5">
            <div className="text-center mb-4">
                <h4
                    className="fw-bold mb-1"
                    style={{ color: '#005088' }}
                >
                    XU HƯỚNG THỜI TRANG
                </h4>

                <p className="text-muted small">
                    Cập nhật những mẹo phối đồ và tin tức phong cách mới nhất
                </p>
            </div>

            {posts.length === 0 ? (
                <div className="alert alert-light text-center border">
                    <p className="text-muted m-0">Hiện tại chưa có bài viết xu hướng nào trong hệ thống.</p>
                </div>
            ) : (
                <div className="row">
                    <div className="row justify-content-center">
                        {posts.map((item) => (
                            <div key={item.id} className="col-md-6 mb-4">
                                <div
                                    className="card h-100 border-0 shadow-sm d-flex flex-row p-3"
                                    style={{ borderRadius: '12px' }}
                                >
                                    <img
                                        src={`${API_URL}${item.imageUrl}`}
                                        alt={item.title}
                                        style={{
                                            width: '130px',
                                            height: '130px',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />

                                    <div
                                        className="ms-3 d-flex flex-column justify-content-between"
                                        style={{ flex: 1 }}
                                    >
                                        <div>
                                            <small className="text-muted">
                                                <i className="far fa-calendar-alt me-1"></i>
                                                {new Date(item.createdDate).toLocaleDateString('vi-VN')}
                                            </small>

                                            <h6
                                                className="fw-bold text-dark my-2"
                                                style={{
                                                    fontSize: '14px',
                                                    lineHeight: '1.4',
                                                    cursor: 'pointer'
                                                }}
                                                onClick={() => navigate(`/post/${item.id}`)}
                                            >
                                                {item.title}
                                            </h6>

                                            <p
                                                className="text-muted small mb-0"
                                                style={{
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 3,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden'
                                                }}
                                            >
                                                {item.shortDescription ||
                                                    'Nhấn để xem chi tiết bài viết...'}
                                            </p>
                                        </div>

                                        <button
                                            className="btn btn-link text-start p-0 mt-2 fw-bold"
                                            style={{
                                                color: '#11CAA0',
                                                textDecoration: 'none'
                                            }}
                                            onClick={() => navigate(`/post/${item.id}`)}
                                        >
                                            Đọc bài viết
                                            <i className="fas fa-long-arrow-alt-right ms-2"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
export default LatestBlog;