function NoteInputBody({ onChange, body }) {
  return (
    <div className="form-floating">
      <textarea type="text" className="form-control" id="floatingBody" placeholder="isi catatan" style={{ height: '100px' }} value={body} onChange={onChange} />
      <label htmlFor="floatingBody">Tulis Catatanmu Disini</label>
    </div>
  )
}

export default NoteInputBody;