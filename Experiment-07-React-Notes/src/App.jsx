
import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem("myNotes");
        return savedNotes ? JSON.parse(savedNotes) : [];
    });

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        localStorage.setItem("myNotes", JSON.stringify(notes));
    }, [notes]);

    function addNote(e) {
        e.preventDefault();

        if (title.trim() === "" || content.trim() === "") {
            alert("Please enter both title and note.");
            return;
        }

        const newNote = {
            id: Date.now(),
            title: title,
            content: content
        };

        setNotes([...notes, newNote]);
        setTitle("");
        setContent("");
    }

    function deleteNote(id) {
        setNotes(notes.filter(note => note.id !== id));
    }

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app">
            <header>
                <h1>My Notes</h1>
                <p>Write down your thoughts and ideas.</p>
            </header>

            <form onSubmit={addNote} className="note-form">
                <input
                    type="text"
                    placeholder="Enter note title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Write your note here..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                />

                <button type="submit">Add Note</button>
            </form>

            <input
                className="search"
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <h2>Your Notes</h2>

            <div className="notes-container">
                {filteredNotes.length === 0 ? (
                    <p className="empty">No notes found.</p>
                ) : (
                    filteredNotes.map(note => (
                        <div className="note-card" key={note.id}>
                            <h3>{note.title}</h3>
                            <p>{note.content}</p>
                            <button onClick={() => deleteNote(note.id)}>
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default App;
