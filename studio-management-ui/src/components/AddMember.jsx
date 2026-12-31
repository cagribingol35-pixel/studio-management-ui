import { useState } from 'react';
import { addMember } from '../api.js';

export default function AddMember({ onAdded, onMessage }) {
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    onMessage(null);
    try {
      const member = await addMember(name);
      setName('');
      onMessage({ type: 'ok', text: `${member.name} kaydedildi.` });
      onAdded();
    } catch (error) {
      onMessage({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="add-member" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="member-name">
        Yeni üyenin adı
      </label>
      <input
        id="member-name"
        type="text"
        placeholder="Yeni üyenin adı"
        autoComplete="off"
        required
        minLength={2}
        maxLength={100}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit" disabled={saving}>
        {saving ? 'Ekleniyor…' : 'Ekle'}
      </button>
    </form>
  );
}
