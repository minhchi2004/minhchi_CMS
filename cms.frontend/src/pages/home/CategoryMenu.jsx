import React, { useState, useEffect } from 'react';
import categoryProductService from '../../services/categoryProductService';

function CategoryMenu() {
    const [categories, setCategories] = useState([]);
    const [activeCat, setActiveCat] = useState(0);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response =
                await categoryProductService.getAllCategoryProducts();

            console.log(response);

            setCategories([
                {
                    id: 0,
                    name: 'Tất cả sản phẩm'
                },
                ...response
            ]);
        } catch (error) {
            console.error('Lỗi lấy danh mục:', error);
        }
    };

    return (
        <div className="my-5 text-center">
            <h3
                className="fw-bold mb-4"
                style={{ color: '#005088' }}
            >
                DANH MỤC SẢN PHẨM
            </h3>

            <div
                className="d-flex flex-wrap justify-content-center"
                style={{ gap: '15px' }}
            >
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCat(cat.id)}
                        className="btn px-4 py-2 fw-bold"
                        style={{
                            borderRadius: '25px',
                            border:
                                activeCat === cat.id
                                    ? '2px solid #005088'
                                    : '1px solid #dee2e6',
                            backgroundColor:
                                activeCat === cat.id
                                    ? '#005088'
                                    : '#fff',
                            color:
                                activeCat === cat.id
                                    ? '#fff'
                                    : '#495057',
                            boxShadow:
                                activeCat === cat.id
                                    ? '0 4px 10px rgba(0,80,136,0.2)'
                                    : 'none',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default CategoryMenu;