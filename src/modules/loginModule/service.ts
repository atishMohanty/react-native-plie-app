import API from '../../instance';

const loginService = async (payload: {
    email: string;
    password: string;
}) => {
    const response = await API.post('/login', payload);
    return response.data;
};


export default {
    loginService,
};

