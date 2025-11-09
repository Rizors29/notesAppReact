import ArchiveButton from './ArchiveButton';
import DeleteButton from './DeleteButton';
import FormatDate from './FormatDate';

function NoteItem({ title, createdAt, body, id, onDelete, onArchive, archived }) {
  return (
    <div className="note-item col">
      <div className="card h-100">
        <div className="card-body">
          <h4 className="note-item__title fw-bold">{title}</h4>
          <p className="note-item__date">{FormatDate(createdAt)}</p>
          <p className="note-item__body">{body}</p>
          <DeleteButton
            id={id}
            onDelete={onDelete} />
          <ArchiveButton
            id={id}
            archived={archived}
            onArchive={onArchive} />
        </div>
      </div>
    </div>
  );
}

export default NoteItem;
