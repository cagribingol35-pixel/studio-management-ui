import { useState } from 'react';
import AddMember from './AddMember.jsx';
import DeleteMemberDialog from './DeleteMemberDialog.jsx';

function initial(name) {
  return name.charAt(0).toLocaleUpperCase('tr-TR');
}

// CSS'teki capitalize "izmir" için "Izmir" yazar; Türkçe büyük harf burada yapılır.
function displayName(name) {
  return initial(name) + name.slice(1);
}

export default function MembersCard({ members, onChange }) {
  const [message, setMessage] = useState(null);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const visibleMembers = members.slice(0, 5);

  function handleDeleted(member) {
    setMessage({ type: 'ok', text: `${member.name} silindi.` });
    setMemberToDelete(null);
    onChange();
  }

  return (
    <article className="card members-card">
      <div className="avatar-stack" aria-hidden="true">
        {visibleMembers.map(({ id, name }, index) => (
          <span key={id} className={`avatar tone-${index % 3}`}>
            {initial(name)}
          </span>
        ))}
        {members.length > visibleMembers.length && (
          <span className="avatar avatar-more">
            +{members.length - visibleMembers.length}
          </span>
        )}
      </div>
      <h2>
        <span className="figure">{members.length}</span> kayıtlı üye
      </h2>
      <ul className="chips">
        {members.map(({ id, name }) => (
          <li key={id} className="chip chip-member">
            {displayName(name)}
            <button
              type="button"
              className="chip-delete"
              aria-label={`${displayName(name)} adlı üyeyi sil`}
              title="Üyeyi sil"
              onClick={() => setMemberToDelete({ id, name: displayName(name) })}
            >
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <AddMember onAdded={onChange} onMessage={setMessage} />
      <p className={`form-message form-${message?.type ?? 'empty'}`} role="status">
        {message?.text}
      </p>

      {memberToDelete && (
        <DeleteMemberDialog
          member={memberToDelete}
          onCancel={() => setMemberToDelete(null)}
          onDeleted={handleDeleted}
        />
      )}
    </article>
  );
}
