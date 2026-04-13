
import { useEffect, useState } from "react";
import API from "./api";
import ReactMarkdown from "react-markdown";

function App() {
  const [notes, setNotes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await API.get("/notes");
    setNotes(res.data);
  };

  const createNote = async () => {
    await API.post("/notes", { title, content });
    fetchNotes();
  };

  const updateNote = async () => {
    if (!selected) return;
    await API.put(`/notes/${selected}`, { title, content });
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await API.delete(`/notes/${id}`);
    fetchNotes();
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "20%", padding: "10px", borderRight: "1px solid" }}>
        <button onClick={createNote}>New</button>
        {notes.map(n => (
          <div key={n.id} onClick={() => {
            setSelected(n.id);
            setTitle(n.title);
            setContent(n.content);
          }}>
            {n.title}
            <button onClick={() => deleteNote(n.id)}>X</button>
          </div>
        ))}
      </div>

      <div style={{ width: "40%", padding: "10px" }}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
        <textarea 
          value={content} 
          onChange={e => setContent(e.target.value)} 
          style={{ width: "100%", height: "80%" }}
        />
        <button onClick={updateNote}>Save</button>
      </div>

      <div style={{ width: "40%", padding: "10px", borderLeft: "1px solid" }}>
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}

export default App;
