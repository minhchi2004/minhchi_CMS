import React from 'react';
import Header from '../../components/Header';
import HeroBanner from './HeroBanner';
import CategoryMenu from './CategoryMenu';
import ProductGrid from './ProductGrid';
import LatestBlog from './LatestBlog';
import Footer from '../../components/Footer';
import LatestProducts from "../../components/LatestProducts";
function Home() {
    return (
        <div className="homepage-wrapper">
            {/* 🎯 SỬA THÀNH DẠNG THẺ THẾ NÀY: */}
            <Header />
            <HeroBanner />
            <div className="container my-4">
                <CategoryMenu />
                <LatestProducts />
                <ProductGrid />
                <LatestBlog />
            </div>
            <Footer />
        </div>
    );
}

export default Home;