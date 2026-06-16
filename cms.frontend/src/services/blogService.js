import axiosClient from '../api/axiosClient';

const blogService = {
    // Hàm g?i API l?y danh m?c các ch? ?? bài vi?t
    getBlogCategories: () => {
        const url = '/Categoriesproduct'; // Kh?p v?i Route qu?n lý chuyên m?c tin t?c ? Backend
        return axiosClient.get(url);
    },

    // Hàm g?i API l?y toàn b? các bài vi?t (M?o ph?i ??, tin t?c th?i trang)
    getAllPosts: () => {
        const url = '/Posts'; // Kh?p v?i Route qu?n lý bài vi?t ? Backend
        return axiosClient.get(url);
    }
};

export default blogService;
