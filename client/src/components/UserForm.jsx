import { useState, useEffect } from 'react'
import { createUser, updateUser } from '../services/api'

const UserForm = ({ user, onSuccess }) => {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (user) {
      setNama(user.nama)
      setEmail(user.email)
    }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (user) {
        await updateUser(user.id, { nama, email })
      } else {
        await createUser({ nama, email })
      }
      setNama('')
      setEmail('')
      onSuccess()
    } catch (error) {
      alert('Gagal menyimpan data')
    }
  }

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">
          {user ? 'Edit User' : 'Tambah User'}
        </h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nama</label>
            <input
              type="text"
              className="form-control"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Simpan
          </button>

          {user && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => {
                setNama('')
                setEmail('')
                onSuccess()
              }}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  )
}

export default UserForm
