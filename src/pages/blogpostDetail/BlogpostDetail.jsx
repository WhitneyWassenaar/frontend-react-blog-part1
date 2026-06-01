import "/src/App.css"
import {useEffect} from "react";
import {Link, useParams} from "react-router-dom";
import blogData from "/src/constants/data.json"
import formatDate from "../../helpers/formatDate/formatDate.jsx";


function BlogpostDetail() {
    useEffect(() => {
        document.title =  blog ? blog.title : "Blogpost detail";
    }, []);

    const {newpost} = useParams();
    const blog = blogData.find(blogObject => blogObject.id === Number(newpost));

    if (!blog) {
        return (
            <div className="page-container">
                <p>Blog niet gevonden</p>
            </div>
        )
    }

    return (
        <div className="page-container">
            <h1>{blog.title} ({blog.readTime} minuten)</h1>
            <h2>{blog.subtitle}</h2>
            <p>Geschreven door {blog.author} op {formatDate(blog.created)}</p>
            <p>{blog.content}</p>
            <p>{blog.comments} reacties - {blog.shares} keer gedeeld</p>
            <Link to={"/overview"}>Terug naar de overzichtspagina</Link>
        </div>
    )
}

export default BlogpostDetail;