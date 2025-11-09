import NoteItem from "./NoteItem";

function NoteList({ notes, onDelete, onArchive }) {
  return (
    <div className="note-list row row-cols-1 row-cols-md-3 g-3 mx-auto mb-4">
      {
        notes.length > 0 ? (
          notes.map((note) => (
            <NoteItem
              key={note.id}
              id={note.id}
              onDelete={onDelete}
              onArchive={onArchive}
              {...note}
            />
          ))
        ) : (
          <p className="text-center mx-auto text-muted fs-5">Tidak ada catatan</p>
        )
      }
    </div>
  );
}

export default NoteList;
