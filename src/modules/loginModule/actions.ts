import { LOGIN } from './types';

// ✅ 1. REQUEST
export const ActionLoginRequest = (type: string, payload: any = {}) => ({
    type,
    payload,
});

export const ActionLoginSuccess = (type: string, payload: any = {}) => ({
    type,
    payload,
});

export const ActionLoginFailure = (type: string, payload: any = {}) => ({
    type,
    payload,
});