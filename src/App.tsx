// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Login from './Auth/Login'
import AppRouter from './Route/AppRouter'

function App() {
  // // const [count, setCount] = useState(0)

  // const context = useContext(GlobalContext)
  // console.log(context?.userId)
  return (
    <>
      <AppRouter />
    </>
  )
}

export default App
