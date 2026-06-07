import "/src/App.css"
import {useEffect, useState} from "react";
import {Link} from "react-router-dom";

import blogData from "/src/constants/data.json";

function OverviewPage() {
    useEffect(() => {
        document.title = "Overview";
        console.log(blogData);

        try {
            setPosts(blogData);

        } catch (error) {
            setError("Data kon helaas niet opgehaald worden")
        }
    }, []);

    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(null);

    function blogList() {
        return (
            <ol>
                {posts?.map(blog =>
                    <li key={blog.id}>
                        <div>
                            <Link to={`/overview/${blog.id}`}>
                                <p>{blog.title} ({blog.author})</p>
                            </Link>
                            <p>{blog.comments} reacties - {blog.shares} gedeeld</p>
                        </div>
                    </li>)}
            </ol>
        )
    }

    return (
        <div className="page-container">
            {error ? (<p>{error}</p>)
                : (<>
                    <p>Op dit moment zijn er {posts?.length} blogs</p>
                    {blogList()}
                </>)
            }
        </div>
    )
}

export default OverviewPage;