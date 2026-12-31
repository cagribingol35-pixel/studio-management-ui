import { useEffect, useRef, useState } from 'react';
import { deleteMember } from '../api.js';

// Silmeden önceki son uyarı. Esc ve "Vazgeç" hiçbir şeyi silmeden kapatır.
export default function DeleteMemberDialog({ member, onCancel, onDeleted }) {
  const dialogRef = useRef(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  async function handleDelete() {
    setDeleting(true);
    setError('');
    try {
      await deleteMember(member.id);
      onDeleted(member);
    } catch (reason) {
      setError(reason.message);
      setDeleting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="confirm"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-text"
      onCancel={(event) => {
        event.preventDefault();
        if (!deleting) onCancel();
      }}
      // Tarayıcı, Esc'ye art arda basılınca pencereyi kendisi de kapatabilir.
      onClose={() => {
        if (!dialogRef.current?.open) onCancel();
      }}
    >
      <h2 id="confirm-title">{member.name} silinsin mi?</h2>
      <p id="confirm-text">
        Üyenin ders kayıtları ve aidat geçmişi de silinir. Bu işlem geri
        alınamaz.
      </p>
      <p className="form-message form-error" role="alert">
        {error}
      </p>
      <div className="confirm-actions">
        <button
          type="button"
          className="confirm-cancel"
          autoFocus
          disabled={deleting}
          onClick={onCancel}
        >
          Vazgeç
        </button>
        <button
          type="button"
          className="confirm-delete"
          disabled={deleting}
          onClick={handleDelete}
        >
          {deleting ? 'Siliniyor…' : 'Evet, sil'}
        </button>
      </div>
    </dialog>
  );
}
