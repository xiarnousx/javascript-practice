import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


// import App from "./reducer-ts/App";
// import App from "./callback-ts/App"
import App from "./generic-component/App";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <App />    
  </StrictMode>,
)
