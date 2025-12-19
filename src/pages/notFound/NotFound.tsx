import bgFundo from "../../assets/404.jpg"
import { Link } from "react-router-dom";

function NotFound() {
  return (
      <main className="grid min-h-screen place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8 bg-cover bg-no-repeat bg-center" style={{backgroundImage: `url(${bgFundo})`}}>
        <div className="text-center">
          <p className="text-base font-semibold text-indigo-600">404</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
            Página não encontrada
          </h1>
          <p className="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            Desculpe, não conseguimos encontrar a página que você está procurando.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to={"/"} className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                Volte para página inicial
            </Link>
          </div>
        </div>
      </main>
  )
}

export default NotFound;