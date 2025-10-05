import { Route, Routes } from "react-router-dom"
import { MainPage } from "./page/MainPage"
import { SingPage } from "./page/SingPage"

function App() {

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-linear-to-br from-orange-500 via-blue-500 to-blue-100/5">
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/details/:id" element={<SingPage />} />
      </Routes>
    </div>
  )
}

export default App
