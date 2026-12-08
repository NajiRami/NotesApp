const NoteForm = ({ newNote, onNoteChange, onSubmit }) => (
  <form onSubmit={onSubmit}>
    <input value={newNote} onChange={onNoteChange} />
    <button type="submit">save</button>
  </form>
)

export default NoteForm
