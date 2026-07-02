import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import LatestBlog from './LatestBlog';

function Blog() {
    return (
        <>
            <Header />

            <div className="container my-5">
                <h2 className="mb-4">Tin Tức / Blog</h2>

                <LatestBlog />
            </div>

            <Footer />
        </>
    );
}

export default Blog;