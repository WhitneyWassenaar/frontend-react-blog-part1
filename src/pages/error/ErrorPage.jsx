import "/src/App.css"
import {useEffect} from "react";

function ErrorPage() {
    useEffect(() => {
        document.title = "Error";
    }, []);

    return (
        <div className="page-container">
            <title>Error</title>
            <h1>error</h1>
        </div>
    )
}

export default ErrorPage;