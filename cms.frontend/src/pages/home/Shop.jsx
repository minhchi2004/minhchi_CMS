import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductGrid from './ProductGrid';
import categoryProductService from '../../services/categoryProductService';

function Shop() {

    // Danh sách danh mục
    const [categories, setCategories] = useState([]);

    // Danh mục đang chọn
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    useEffect(() => {
        loadCategories();
    }, []);


    // Lấy danh mục từ API
    const loadCategories = async () => {
        try {
            const response =
                await categoryProductService.getAllCategoryProducts();

            console.log("Danh mục:", response);

            setCategories(response);

        } catch (error) {
            console.log("Lỗi lấy danh mục:", error);
        }
    };

    return (
        <>
            <Header />

            <div className="container my-5">

                <div className="row">

                    {/* Sidebar */}
                    <div className="col-md-3">

                        {/* Danh mục */}
                        <div className="card shadow-sm p-3 mb-4">

                            <h5 className="mb-3 fw-bold">
                                Danh mục sản phẩm
                            </h5>

                            <ul className="list-group list-group-flush">

                                <li
                                    className={`list-group-item ${selectedCategory === null ? 'active' : ''}`}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setSelectedCategory(null)}
                                >
                                    Tất cả sản phẩm
                                </li>

                                {categories?.map((item) => (
                                    <li
                                        key={item.id}
                                        className={`list-group-item ${selectedCategory === item.name ? 'active' : ''}`}
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => setSelectedCategory(item.name)}
                                    >
                                        {item.name}
                                    </li>
                                ))}

                            </ul>

                        </div>

                        {/* Khoảng giá */}
                        <div className="card shadow-sm p-3">

                            <h6
                                className="fw-bold text-uppercase mb-3"
                                style={{
                                    letterSpacing: '2px',
                                    fontSize: '14px'
                                }}
                            >
                                Khoảng giá
                            </h6>

                            <input
                                type="number"
                                className="form-control mb-3"
                                placeholder="Từ giá"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />

                            <input
                                type="number"
                                className="form-control mb-3"
                                placeholder="Đến giá"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />

                            <button
                                className="btn btn-outline-dark w-100 fw-bold"
                            >
                                XÓA LỌC
                            </button>

                        </div>

                    </div>

                    {/* Danh sách sản phẩm */}
                    <div className="col-md-9">

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <h4 className="fw-bold">
                                Cửa Hàng
                            </h4>

                        </div>

                        {/* Truyền danh mục sang ProductGrid */}
                        <ProductGrid
                            selectedCategory={selectedCategory}
                            minPrice={minPrice}
                            maxPrice={maxPrice}
                        />

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Shop;