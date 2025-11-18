import { BrowserRouter, Route, Routes, Link } from "react-router-dom"
import UserPage from './pages/UserPage'
import PostPage from './pages/PostPage'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">React CRUD</Link>

          <div className="navbar-nav">
            <Link className="nav-link" to="/users">User</Link>
            <Link className="nav-link" to="/posts">Post</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="container py-5 text-center">
              <h1>Selamat Datang</h1>
              <p className="lead">Silahkan pilih menu</p>
            </div>
          }
        />

        {/* Halaman User */}
        <Route path="/users" element={<UserPage />} />

        {/* Halaman Post */}
        <Route path="/posts" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
