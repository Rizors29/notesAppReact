function NoteInputTitle({ onChange, title }) {
  return (
    <div className="form-floating mb-3">
      <input type="text" className="form-control" id="floatingTitle" placeholder="judul catatan" value={title} onChange={onChange} />
      <label htmlFor="floatingTitle">Judul Catatan</label>
    </div>
  )
}

export default NoteInputTitle;