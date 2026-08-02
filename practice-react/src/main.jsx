import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import darkModeReducer from './state-types/redux/darkModeSlice';
// import App from './state-types/redux/app-reducer'
import { AppDataMode } from './routers/app';
import { AppDeclartiveMode } from './routers/app';
import { AppLazyLoaded } from './routers/app';
import { AppGuardRoutes } from './routers/app';
import { AppOptimize } from './performance/app';
import { AppVL } from './performance/virtual-list';

export const store = configureStore({
  reducer: {
    darkMode: darkModeReducer
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AppVL />
    </Provider>
  </StrictMode>,
)
