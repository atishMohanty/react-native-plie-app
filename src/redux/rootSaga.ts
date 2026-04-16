import { all } from 'redux-saga/effects';
import allLoginSaga from '../modules/loginModule/saga';

export default function* rootSaga() {
    yield all([
        allLoginSaga(),
    ]);
}
