import { useNavigate, useParams } from "react-router";
import { useFetch } from "./useFetch";

export const BlogDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: blogs, isPending, error } = useFetch(`http://localhost:8000/blogs/${id}`);
    
    const handleDelete = () => {
        
        fetch(`http://localhost:8000/blogs/${blogs.id}`, {
            method: "DELETE"
            })
            .then(() => { 
                console.log("Deleted");
                navigate("/")
             })
    };

    return ( 
        <div>
            <h1>BlogDetails</h1>
            <div className="blog-details">
                { error && <div>{ error }</div> }
                { isPending && <div>Loading</div> }
                { blogs && (
                    <article>
                        <h2>{blogs.title}</h2> 
                        <p>{blogs.author}</p>
                        <div>{blogs.body}</div>  
                    </article>
                )}                    
            </div>
            <button onClick={handleDelete} >Delete</button>
        </div>
     );
}