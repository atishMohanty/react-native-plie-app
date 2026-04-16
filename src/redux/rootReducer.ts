import { combineReducers } from 'redux';
import loginReducer from '../modules/loginModule/reducer';

export default combineReducers({
    login: loginReducer,
});
