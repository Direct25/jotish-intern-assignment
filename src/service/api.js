import axios from 'axios';

export const fetchTableData = async () => {
    try {
        const response = await axios.post('https://backend.jotish.in/backend_dev/gettabledata.php', {
            username: "test",
            password: "123456"
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};