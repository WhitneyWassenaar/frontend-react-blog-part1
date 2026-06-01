import "/src/App.css"
import {useEffect} from "react";

function OverviewPage() {
    useEffect(() => {
        document.title = "Overview";
    }, []);

    return (
        <div className="page-container">
            <h1>Dit is overview</h1>
        </div>
    )
}

export default OverviewPage;