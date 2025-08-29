import { useNavigate } from "react-router";

export function BlogList({blogs}) {
    const navigate = useNavigate()
    return(
        <div>
            { blogs.map((blog) => (
                <div className="blog-preview" key={blog.id} onClick={()=> {navigate(`/blogs/${blog.id}`)}}>
                    <h2>{ blog.title }</h2>
                    <p>Written by { blog.author }</p>
                </div>
            )) }
        </div>
    )
}

// export default BlogList;