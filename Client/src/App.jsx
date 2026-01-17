import { Toaster  } from "sonner"
import { BrowserRouter, Route , Router, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import NotFound from "./pages/NotFound"
import LoginPage from "./pages/LoginPage"

function App() {
  

  return (
    <>
     <BrowserRouter>
     
     <Routes>

        <Route path="/" element={<HomePage/>}/>

         <Route path="/login" element={<LoginPage/>}/>

        <Route path="*" element={<NotFound/>}/>

     </Routes>
     
     </BrowserRouter>

    </>
  )
}

export default App
