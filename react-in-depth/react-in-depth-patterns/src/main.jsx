import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './composite/AppComposite'
// import App from './optimization/MythBuster';
// import App from './optimization/MemoExample';
// import App from './dev-tool/App';
// import App from "./css-app/css-files/App";
// import App from "./css-app/css-modules/App";
import App from "./css-app/styled-components/App";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
