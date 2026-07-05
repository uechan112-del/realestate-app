import { useState } from 'react'

// 物件の新規登録・編集で共用するフォーム
export function PropertyForm({ initialValues, onSubmit, onCancel, submitting }) {
  const [name, setName] = useState(initialValues?.name ?? '')
  const [rent, setRent] = useState(initialValues?.rent ?? '')
  const [area, setArea] = useState(initialValues?.area ?? '')
  const [layout, setLayout] = useState(initialValues?.layout ?? '')

  const isEditing = Boolean(initialValues)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ name, rent: Number(rent), area, layout })
  }

  return (
    <form className="property-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? '物件を編集' : '物件を登録'}</h2>

      <label htmlFor="name">物件名</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />

      <label htmlFor="rent">家賃（円）</label>
      <input
        id="rent"
        type="number"
        min="0"
        value={rent}
        onChange={(e) => setRent(e.target.value)}
        required
      />

      <label htmlFor="area">エリア名</label>
      <input id="area" value={area} onChange={(e) => setArea(e.target.value)} required />

      <label htmlFor="layout">間取り</label>
      <input
        id="layout"
        placeholder="例：1LDK"
        value={layout}
        onChange={(e) => setLayout(e.target.value)}
        required
      />

      <div className="property-form-actions">
        <button type="submit" disabled={submitting}>
          {isEditing ? '更新する' : '登録する'}
        </button>
        {isEditing && (
          <button type="button" className="secondary" onClick={onCancel}>
            キャンセル
          </button>
        )}
      </div>
    </form>
  )
}
