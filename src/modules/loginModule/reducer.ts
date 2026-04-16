import { LOGIN } from './types';

interface LoginState {
    loading: boolean;
    data: any;
    error: any;
}

const initialState: LoginState = {
    loading: false,
    data: null,
    error: null,
};

export default function loginReducer(
    state = initialState,
    action: any
): LoginState {
    switch (action.type) {
        case LOGIN.LOGIN_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };

        case LOGIN.LOGIN_SUCCESS:
            return {
                ...state,
                loading: false,
                data: action.payload,
            };

        case LOGIN.LOGIN_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };

        default:
            return state;
    }
}
