import {createStore} from 'redux'
import {gameReducer} from './reducers.jsx'

export const store = createStore(gameReducer);