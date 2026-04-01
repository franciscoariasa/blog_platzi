import React from 'react';
import ReactDOM from 'react-dom';
import './css/index.css';
import './css/iconos.css';
import App from './Components/App';

import {createStore, applyMiddleware} from 'redux';
import {Provider} from 'react-redux';
import reduxThunk from 'redux-thunk';

import reducers from './reducers';

const store = createStore(
    reducers,//todos los reducers
    {},//Estado inicial
    applyMiddleware(reduxThunk)
);

ReactDOM.render(
//<App />, 
< Provider store ={store}>
    <App />

</Provider>,
document.getElementById('root')
);

