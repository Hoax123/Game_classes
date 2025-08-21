import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux";
import {store} from "./redux/store.jsx";
import {Game} from "./components/Game/Game.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Provider store={store}>
            <Game />
      </Provider>
  </StrictMode>,
)
