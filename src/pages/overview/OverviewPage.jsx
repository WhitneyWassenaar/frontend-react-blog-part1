import "/src/App.css"
import {useEffect, useState} from "react";

import blogData from "/src/constants/data.json";
import BlogList from "../../components/bloglist/BlogList.jsx";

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

    return (
        <div className="page-container">
            {error ? (<p>{error}</p>)
                : (<>
                    <p>Op dit moment zijn er {posts?.length} blogs</p>
                    <BlogList posts={posts}/>
                </>)
            }
        </div>
    )
}

export default OverviewPage;