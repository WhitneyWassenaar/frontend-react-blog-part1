import "/src/App.css"
import {useEffect} from "react";
import {Link} from "react-router-dom";

import blogData from "/src/constants/data.json";

function OverviewPage() {
    useEffect(() => {
        document.title = "Overview";
    }, []);

   const blogs = blogData;

   function blogList() {
       return (
           <ol>
               {blogs.map(blog=>
                   <li key={blog.id}>
                       <div>
                           <Link to={`/new-blogpost/${blog.id}`}>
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
            <p>Op dit moment zijn er {blogData.length} blogs</p>
            {blogList()}
        </div>
    )
}

export default OverviewPage;