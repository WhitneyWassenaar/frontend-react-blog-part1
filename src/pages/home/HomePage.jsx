import "/src/App.css"
import logo from "/src/assets/logo-black.png"
import {useEffect} from "react";

function HomePage() {
    useEffect(() => {
        document.title = "Home";
    }, []);

    return (
        <div className="page-container">
            <img src={logo} alt="Company logo"/>
            <h1>Begin hier met het maken van jouw blog-applicatie!</h1>
        </div>
    )
}

export default HomePage;