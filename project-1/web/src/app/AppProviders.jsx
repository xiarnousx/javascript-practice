import { Provider } from 'react-redux';
import { store } from './store';
import { App } from './App';

export const AppProviders = () => {
    return (
        <Provider store={store}>
            <App />
        </Provider>
    );
}