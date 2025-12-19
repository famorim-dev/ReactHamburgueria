import { BrowserRouter } from "react-router-dom"
import Rotas from "./routes/router.js"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ToastContainer } from "react-toastify";

function App() {
  const query = new QueryClient();
  return (
    <QueryClientProvider client={query}>
      <BrowserRouter>
        <Rotas/>
        <ToastContainer/>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
