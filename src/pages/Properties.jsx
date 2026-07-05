import { useEffect, useState } from 'react'
import { PropertyForm } from '../components/PropertyForm'
import { useAuth } from '../contexts/AuthContext'
import { createProperty, deleteProperty, fetchProperties, updateProperty } from '../lib/properties'

export function Properties() {
  const { user, signOut } = useAuth()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)
  const [formResetKey, setFormResetKey] = useState(0)

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchProperties()
      setProperties(data)
    } catch (err) {
      setError('物件一覧の取得に失敗しました：' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (values) => {
    setSubmitting(true)
    setError('')
    try {
      const created = await createProperty({ ...values, userId: user.id })
      setProperties((prev) => [created, ...prev])
      setFormResetKey((prev) => prev + 1)
    } catch (err) {
      setError('物件の登録に失敗しました：' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleUpdate = async (values) => {
    setSubmitting(true)
    setError('')
    try {
      const updated = await updateProperty(editingProperty.id, values)
      setProperties((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
      setEditingProperty(null)
    } catch (err) {
      setError('物件の更新に失敗しました：' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('この物件を削除しますか？')) return

    setError('')
    try {
      await deleteProperty(id)
      setProperties((prev) => prev.filter((p) => p.id !== id))
      if (editingProperty?.id === id) setEditingProperty(null)
    } catch (err) {
      setError('物件の削除に失敗しました：' + err.message)
    }
  }

  return (
    <div className="properties-page">
      <header className="properties-header">
        <div>
          <h1>物件一覧</h1>
          <p className="user-email">{user?.email}</p>
        </div>
        <button onClick={() => signOut()}>ログアウト</button>
      </header>

      {error && <p className="error-message">{error}</p>}

      <PropertyForm
        key={editingProperty?.id ?? `new-${formResetKey}`}
        initialValues={editingProperty}
        onSubmit={editingProperty ? handleUpdate : handleCreate}
        onCancel={() => setEditingProperty(null)}
        submitting={submitting}
      />

      {loading ? (
        <p className="loading-text">読み込み中...</p>
      ) : properties.length === 0 ? (
        <p className="empty-text">登録されている物件はありません</p>
      ) : (
        <div className="property-grid">
          {properties.map((property) => (
            <div className="property-card" key={property.id}>
              <h2>{property.name}</h2>
              <p className="property-rent">家賃：{property.rent.toLocaleString()}円</p>
              <p className="property-area">エリア：{property.area}</p>
              <p className="property-layout">間取り：{property.layout}</p>
              <div className="property-card-actions">
                <button onClick={() => setEditingProperty(property)}>編集</button>
                <button className="danger" onClick={() => handleDelete(property.id)}>
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
