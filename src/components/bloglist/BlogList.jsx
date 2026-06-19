import {Link} from "react-router-dom";

function BlogList({posts}) {
    return (
        <ul>
            {posts?.map(blog =>
                <li key={blog.id}>
                    <div>
                        <Link to={`/overview/${blog.id}`}>
                            <p>{blog.title} ({blog.author})</p>
                        </Link>
                        <p>{blog.comments} reacties - {blog.shares} gedeeld</p>
                    </div>
                </li>)}
        </ul>
    )
}

export default BlogList;