import { useState, useEffect } from 'react'
import { getPosts, deletePost } from '../services/api'

const PostList = ({ onEdit }) => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await getPosts()
      setPosts(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching posts:', error)
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Apakah anda ingin menghapus data?')) {
      try {
        await deletePost(id)
        fetchPosts()
      } catch (error) {
        alert('Gagal menghapus data')
      }
    }
  }

  if (loading) return <div className="text-center">Loading...</div>

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>No</th>
            <th>Judul</th>
            <th>Konten</th>
            <th>User</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {posts.map((post, i) => (
            <tr key={post.id}>
              <td>{i + 1}</td>
              <td>{post.title}</td>
              <td>{post.content}</td>
              <td>{post.user?.nama}</td>

              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => onEdit(post)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(post.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PostList
