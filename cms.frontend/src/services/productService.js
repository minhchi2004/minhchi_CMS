import axiosClient from '../api/axiosClient';

const productService = {

    getAllProducts: () => {
        return axiosClient.get('/Products');
    },

    getById: (id) => {
        return axiosClient.get(`/Products/${id}`);
    }

};

export default productService;