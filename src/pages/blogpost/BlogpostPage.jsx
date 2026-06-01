import "/src/App.css"
import {useEffect} from "react";

function BlogpostPage() {
    useEffect(() => {
        document.title = "New blogposts";
    }, []);

    return (
        <div className="page-container">
            <h1>New posts</h1>
        </div>
    )
}

export default BlogpostPage;