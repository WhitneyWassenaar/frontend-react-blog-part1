import "/src/App.css"
import logo from "/src/assets/logo-black.png"
import {useEffect} from "react";
import axios from "axios";
import Button from "../../components/Button/Button.jsx";

function HomePage() {
    useEffect(() => {
        document.title = "Home";
    }, []);

    async function fetchBlogData() {
        try {
            const response = await axios.get("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
                {
                    headers: {
                        'novi-education-project-id': '49b4160f-db3c-48c0-a2c4-a7f38bc5b791'
                    }
                });
            console.log("API response", response.data)
            return response.data;
        } catch (error) {
            console.error("Er is iets mis gegaan", error);
        }
    }

    async function fetchBlogByID(id) {
        try {
            const response = await axios.get(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/${id}`,
                {
                    headers: {
                        'novi-education-project-id': '49b4160f-db3c-48c0-a2c4-a7f38bc5b791'
                    }
                });
            console.log("Post 6:", response.data);
            return response.data;
        } catch (error) {
            console.error("Er is iets mis gegaan", error);
        }
    }

    async function createNewPost() {
        try {
            const newPost = {
                "title": "Wat gebruiker heeft ingevuld",
                "subtitle": "Wat gebruiker heeft ingevuld",
                "content": "Wat gebruiker heeft ingevuld, in dit geval minder dan 100 woorden",
                "author": "Voornaam achternaam",
                "created": "2023-09-21T09:30:00Z",
                "readTime": 1,
                "comments": 0,
                "shares": 0
            }

            const response = await axios.post(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts`,
                newPost,
                {
                    headers: {
                        'novi-education-project-id': '49b4160f-db3c-48c0-a2c4-a7f38bc5b791'
                    }
                });
            console.log("Post created", response.data);
            return response.data;
        } catch (error) {
            console.error("Er is iets mis gegaan", error);
        }
    }

    async function deletePostById(id) {
        try {

            const response = await axios.delete(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/${id}`,
                {
                    headers: {
                        'novi-education-project-id': '49b4160f-db3c-48c0-a2c4-a7f38bc5b791'
                    }
                });
            console.log("Post successfully deleted", response.data);
            return response.data;
        } catch (error) {
            console.error("Er is iets mis gegaan met het verwijderen van de post", error);
        }
    }

    async function updatePostById(id) {
        const post = await fetchBlogByID(id);
        const updatedPost = {
            ...post,
            subtitle:"Nieuwe subtitle"
        }
        try {

            const response = await axios.put(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/${id}`,
                updatedPost,
                {
                    headers: {
                        'novi-education-project-id': '49b4160f-db3c-48c0-a2c4-a7f38bc5b791'
                    }
                });
            console.log("Post successfully updated", response.data);
            return response.data;
        } catch (error) {
            console.error("Er is iets mis gegaan met het updaten van de post", error);
        }
    }

    return (
        <div className="page-container">
            <img src={logo} alt="Company logo"/>
            <h1>Begin hier met het maken van jouw blog-applicatie!</h1>
            <Button
                type={"button"}
                onClick={fetchBlogData}
                text={"Haal data van backend op"}
            />

            <Button
                type={"button"}
                onClick={()=> fetchBlogByID(6)}
                text={"Haal data van post 6 op"}
            />

            <Button
                type={"button"}
                onClick={createNewPost}
                text={"Maak een nieuwe post"}
            />

            <Button
                type={"button"}
                onClick={() =>deletePostById(33)}
                text={"Verwijder post"}
            />

            <Button
                type={"button"}
                onClick={() =>updatePostById(6)}
                text={"Update post"}
            />
        </div>
    )
}

export default HomePage;