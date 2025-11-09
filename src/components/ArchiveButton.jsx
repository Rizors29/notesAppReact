function ArchiveButton({ id, onArchive, archived }) {
  return (
    <button className={`note-item__archive btn btn-sm ${archived ? "btn btn-secondary" : "btn-success"}`} onClick={() => onArchive(id)}>
      {archived ? "Pindahkan" : "Arsipkan"}
    </button>
  )
}
 
export default ArchiveButton;