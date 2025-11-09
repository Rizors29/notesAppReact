import React from "react";
import { getInitialData } from "../utils";
import NoteList from "./NoteList";
import NoteInput from "./NoteInput";
import NoteHeader from "./NoteHeader";

class NoteApp extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getInitialData()
    }
    
    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onMoveHandler = this.onMoveHandler.bind(this);
  }

  onDeleteHandler(id) {
    const notes = this.state.notes.filter(note => note.id !== id);
    this.setState({ notes });
  }

  onArchiveHandler(id) {
    const notes = this.state.notes.map((note) =>
      note.id === id ? { ...note, archived: true } : note
    );
    this.setState({ notes });
  }

  onMoveHandler(id) {
    const notes = this.state.notes.map((note) =>
      note.id === id ? { ...note, archived: false } : note
    );
    this.setState({ notes });
  }

  onAddNoteHandler({ title, body }) {
    this.setState((prevState) => {
      return {
        notes: [
          ...prevState.notes,
          {
            id: +new Date(),
            title,
            body,
            createdAt: new Date().toISOString(),
            archived: false
          }
        ]
      }
    });
  }

  render() {
    return (
      <div className="note-app">
        <NoteHeader />
        <NoteInput
          addNote={this.onAddNoteHandler} />
        <h3 className="text-center pb-4">Catatan Aktif</h3>
        <NoteList
          notes={this.state.notes.filter((note) => !note.archived)}
          onDelete={this.onDeleteHandler}
          onArchive={this.onArchiveHandler} />
        <h3 className="text-center pb-4">Arsip</h3>
        <NoteList
          notes={this.state.notes.filter((note) => note.archived)}
          onDelete={this.onDeleteHandler}
          onArchive={this.onMoveHandler} />
      </div>
    );
  }
}

export default NoteApp;