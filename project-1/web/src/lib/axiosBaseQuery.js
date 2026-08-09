import { httpClient } from './httpClient';

export const axiosBaseQuery = () => async ({ url, method = 'get', data, params }) => {
    try {
        const result = await httpClient({ url, method, data, params });
        return { data: result.data };
    } catch (error) {
        return {
            error: {
                status: error.response?.status,
                data: error.response?.data || error.message,
            },
        }
    }
};