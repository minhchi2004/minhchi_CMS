import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import productService from '../../services/productService';

function ProductGrid({
    selectedCategory = null,
    minPrice,
    maxPrice,
    keyword
}) {

    // Danh sách tất cả sản phẩm
    const [products, setProducts] = useState([]);

    // Loading
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);

                const data = await productService.getAllProducts();
                console.log(data);
                setProducts(data);
            } catch (error) {
                console.error("Không thể lấy danh sách sản phẩm từ API:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    //// Lọc sản phẩm theo danh mục
    //const filteredProducts = products.filter(product => {

    //    const matchCategory =
    //        !selectedCategory ||
    //        product.categoryName === selectedCategory;

    //    const matchMin =
    //        !minPrice ||
    //        product.price >= Number(minPrice);

    //    const matchMax =
    //        !maxPrice ||
    //        product.price <= Number(maxPrice);

    //    return matchCategory && matchMin && matchMax;
    //});
    const filteredProducts = products.filter(product => {

        const matchCategory =
            !selectedCategory ||
            product.categoryName === selectedCategory;

        const matchMin =
            !minPrice ||
            product.price >= Number(minPrice);

        const matchMax =
            !maxPrice ||
            product.price <= Number(maxPrice);

        const matchKeyword =
            !keyword ||
            product.name.toLowerCase().includes(keyword.toLowerCase());

        return (
            matchCategory &&
            matchMin &&
            matchMax &&
            matchKeyword
        );
    });
    return (
        <div className="my-5 text-left">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4
                    className="font-weight-bold m-0"
                    style={{
                        color: '#005088',
                        borderLeft: '4px solid #11CAA0',
                        paddingLeft: '10px'
                    }}
                >
                    {/*{selectedCategory*/}
                    {/*    ? `DANH MỤC: ${selectedCategory.toUpperCase()}`*/}
                    {/*    : 'SẢN PHẨM NỔI BẬT'}*/}
                </h4>

                <a
                    href="/shop"
                    className="text-decoration-none font-weight-bold"
                    style={{ color: '#11CAA0' }}
                >
                    Xem tất cả ({filteredProducts.length})
                </a>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="sr-only">
                            Đang tải dữ liệu...
                        </span>
                    </div>

                    <p className="text-muted mt-2 small">
                        Đang kết nối tới API Server ASP.NET Core...
                    </p>
                </div>
            ) : (
                <div className="row">
                    {filteredProducts.length > 0 ? (

                        filteredProducts.map(product => (
                            <div
                                key={product.id}
                                className="col-lg-3 col-md-4 col-sm-6 mb-4"
                            >
                                <ProductCard product={product} />
                            </div>
                        ))

                    ) : (
                        <div className="col-12 text-center py-5 text-muted">
                            <i
                                className="fas fa-box-open fa-2x mb-3"
                                style={{ opacity: 0.3 }}
                            ></i>

                            <p>
                                Không có sản phẩm thuộc danh mục này.
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default ProductGrid;