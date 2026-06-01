import "/src/App.css"
import {useEffect} from "react";
import {useParams} from "react-router-dom";

function BlogpostDetail() {
    useEffect(() => {
        document.title = "Blogpost detail";
    }, []);

    const {newpost} = useParams();

    return (
        <div className="page-container">
            <h1>Blogpost detail</h1>
            <div>Dit is {newpost}</div>
        </div>
    )
}

export default BlogpostDetail;