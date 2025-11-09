function DeleteButton({ id, onDelete }) {
  return (
    <button className="note-item__delete btn btn-sm btn-danger me-2" onClick={() => onDelete(id)}>
      Delete
    </button>
  )
}
 
export default DeleteButton;