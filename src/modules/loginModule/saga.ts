import { call, put, takeLatest } from 'redux-saga/effects';
import { LOGIN } from './types';
import services from './service'; // 👈 using default export
import { ActionLoginSuccess, ActionLoginFailure } from './actions';

function* loginSaga(action: any): any {
    try {
        // ✅ Correct function call
        const response = yield call(services.loginService, action.payload);

        // ✅ Dispatch success
        yield put(ActionLoginSuccess(LOGIN.LOGIN_SUCCESS, response));
    } catch (error: any) {
        // ✅ Dispatch failure
        yield put(ActionLoginFailure(LOGIN.LOGIN_FAILURE, error));
    }
}

export default function* allLoginSaga() {
    yield takeLatest(LOGIN.LOGIN_REQUEST, loginSaga);
}
