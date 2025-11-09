import React from "react";
import NoteInputTitle from "./NoteInputTitle";
import NoteInputBody from "./NoteInputBody";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: ''
    }

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    if (event.target.value.length <= 50) {
      this.setState(() => {
        return {
          title: event.target.value
        }
      })
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value
      }
    })
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
  }

  render() {
    return (
      <div className="d-flex justify-content-center p-5">
        <div className="bg-primary-subtle card border-0" style={{ width: '40rem' }}>
          <h3 className="card-title">Buat Catatan</h3>
          <p className="text-end">Sisa karakter: {50 - this.state.title.length}</p>
          <form className="note-input d-grid" onSubmit={this.onSubmitEventHandler}>
            <NoteInputTitle
              title={this.state.title}
              onChange={this.onTitleChangeEventHandler} />
            <NoteInputBody
              body={this.state.body}
              onChange={this.onBodyChangeEventHandler} />
            <button type="submit" className="btn btn-primary my-2 fw-semibold">Buat</button>
          </form>
        </div>
      </div>
    )
  }
}

export default NoteInput;