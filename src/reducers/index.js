import {combineReducers} from 'redux';
import usuariosReducers from './usuariosReducers';
import publicacionesReducers from './publicacionesReducers';
import tareasReducer from './tareasReducer';

export default combineReducers({

    usuariosReducers,
    publicacionesReducers,
    tareasReducer

})