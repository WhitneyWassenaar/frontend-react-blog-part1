import "/src/App.css"
import {useEffect, useState} from "react";
import {Link, useParams} from "react-router-dom";
import blogData from "/src/constants/data.json"
import formatDate from "../../helpers/formatDate/formatDate.jsx";


function BlogpostDetail() {
    const {newpost} = useParams(); // url id van een blogpost

    const [blogPost,setNewBlogPost] = useState([null]) // hier wordt 1 blogpost opgeslagen


    useEffect(() => {
        const blog = blogData.find(blogObject => String(blogObject.id) === String(newpost)); // Hier wordt een specifieke blog opgezocht

        console.log("blog gevonden",blog) // console.log voor controle dat er een blogpost is opgehaald
        setNewBlogPost(blog) // de state wordt vervangen door de blogpost die is opgehaald, dus hier zit 1 blogpost in
        document.title =  blog ? blog.title : "Blogpost detail"; // de titel wordt geladen

    }, [newpost]); //iets dat de effect opnieuw moet triggeren, dat is dus newpost, omdat dit de id is, en in de url wordt meegegeven om een specifieke blog op te halen, `blog` is opgehaalde data, in dit geval 1 blogpost.
    if (!blogPost) {
        return (
            <div className="page-container">
                <p>Blog niet gevonden</p>
            </div>
        )
    }

    return (
        <div className="page-container">
            <h1>{blogPost.title} ({blogPost.readTime} minuten)</h1>
            <h2>{blogPost.subtitle}</h2>
            <p>Geschreven door {blogPost.author} op {formatDate(blogPost.created)}</p>
            <p>{blogPost.content}</p>
            <p>{blogPost.comments} reacties - {blogPost.shares} keer gedeeld</p>
            <Link to={"/overview"}>Terug naar de overzichtspagina</Link>
        </div>
    )
}

export default BlogpostDetail;