import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const ReactElement = {
  type: 'a',
  props: {
    href: 'https://google.com',
    target: '_blank'
  },
  children: 'Click me to visit Google'
}

function MyApp() {
  return (
    <div>
      <h1>My Custom App!</h1>
      <a href="https://google.com" target="_blank">
        Visit Google
      </a>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  
    <MyApp />
  
)