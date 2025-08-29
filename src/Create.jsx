import { useState } from "react";
import { useNavigate } from "react-router";

export const Create = () => {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [author, setAuthor] = useState("Ghalib");
    const [IsPending, setPending] = useState(false);
    const navigate = useNavigate();

    const handleSubmit= (event) => {
        
        event.preventDefault();
        const blog = {title, body, author};
        console.log(blog);
        
        setPending(true);

        fetch("http://localhost:8000/blogs", 
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(blog)
            })
            .then(() => {
                navigate("/");
                setPending(false);
            });
    }

    return ( 
        <div className="create">
            <h1>A New Blog</h1>
            <form 
                onSubmit={handleSubmit}
            >
                <label>Blog Title:</label>
                <input 
                    onChange={(event) => setTitle(event.target.value) }
                    value={title}
                    type="text" 
                    required
                />
                <label>Blog Body:</label>
                <textarea 
                    onChange={(event) => setBody(event.target.value) }
                    value={body}
                    required
                ></textarea>
                <label>Blog Author:</label>
                <select
                    onChange={(event) => setAuthor(event.target.value) }
                    value={author}
                >
                    <option value="Ghalib">Ghalib</option>
                    <option value="Ayomo">Ghalib</option>
                    <option value="Ola">Ola</option>
                </select>
                { !IsPending && <button>Add Blog</button>}
                { IsPending && <button>Adding Blog...</button>}
            </form>
        </div>
     );
}
 
// export default Create;