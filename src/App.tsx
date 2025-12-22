import { BrowserRouter } from "react-router-dom"
import Rotas from "./routes/router.js"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ToastContainer } from "react-toastify";

const query = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={query}>
      <BrowserRouter>
        <div className="bg-background text-text min-h-screen">
          <Rotas/>
        <ToastContainer/>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
