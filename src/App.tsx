import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { About } from './pages/About'
import { ArticleDetail, Articles } from './pages/Articles'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProjectDetail } from './pages/ProjectDetail'
import { Projects } from './pages/Projects'
import { Prototypes } from './pages/Prototypes'
import { Uses } from './pages/Uses'

function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <div className="fixed inset-0 flex justify-center sm:px-8">
        <div className="flex w-full max-w-7xl lg:px-8">
          <div className="w-full bg-white ring-1 ring-zinc-100 dark:bg-black/60 dark:ring-zinc-300/10" />
        </div>
      </div>
      <div className="relative flex w-full min-w-0 flex-col">
        <Header />
        <main className="flex-auto">
          {/* A new key per page replays the entrance animation. */}
          <div key={pathname} className="page-enter"><Outlet /></div>
        </main>
        <Footer />
      </div>
      <ScrollRestoration />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/projects', element: <Projects /> },
      { path: '/projects/:slug', element: <ProjectDetail /> },
      { path: '/prototypes', element: <Prototypes /> },
      { path: '/articles', element: <Articles /> },
      { path: '/articles/:slug', element: <ArticleDetail /> },
      { path: '/uses', element: <Uses /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export const App = () => <RouterProvider router={router} />
