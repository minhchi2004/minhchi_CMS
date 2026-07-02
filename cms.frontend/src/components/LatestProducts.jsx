import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function LatestProducts() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://localhost:7072/api/products/latest")
            .then(res => res.json())
            .then(data => {
                console.log("API:", data);
                setProducts(data);
            })
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="mt-5">
            <h2 className="text-center mb-4">SẢN PHẨM MỚI NHẤT</h2>

            <div className="row">
                {products.map(product => (
                    <div className="col-md-4 mb-4" key={product.id}>
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default LatestProducts;