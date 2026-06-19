import "/src/App.css";
import "./BlogpostPage.css";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import Input from "../../components/Input/Input.jsx";
import Textarea from "../../components/Textarea/Textarea.jsx";
import calculateReadTime from "../../helpers/calculateReadTime/calculateReadTime.jsx";
import axios from "axios";

function BlogpostPage() {
    const navigate = useNavigate();
    useEffect(() => {
        document.title = "New blogposts";
    }, []);

    const [title, setTitle] = useState("");
    const [subTitle, setSubTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [message, setMessage] = useState("");

    const [success, setSuccess] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault(); // Dit hoort buiten de try/catch blok omdat deze functie geen async error gaat geven
        try {
            const newBlogPost = {
                title,
                subtitle:subTitle,
                author,
                content: message,
                comments: 0,
                shares : 0,
                readTime:calculateReadTime(message),
                created: new Date().toISOString()
            };

           const response = await axios.post(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts`,newBlogPost,
                {headers: {
                        'novi-education-project-id': '49b4160f-db3c-48c0-a2c4-a7f38bc5b791'
                    }}
                )

            console.log(response.data,newBlogPost)

            setSuccess(true);

            setTimeout(() => {
                navigate("/overview");
            }, 2000);
        }

        catch (error) {
            console.log("Het versturen is niet gelukt",error);
        }

    }

    return (
        <div className="page-container">
            <h1>New posts</h1>
            {success && <h2>✔ Blog succesvol opgeslagen!</h2>}
            <form className="newpost-form" onSubmit={handleSubmit}>
                <label htmlFor={"title"}>Titel</label>
                <Input
                    type={"text"}
                    id={"title"}
                    name={"title"}
                    value={title}
                    placeholder={"Voer blogtitel in"}
                    onChange={(event) => setTitle(event.target.value)}
                />

                <label htmlFor={"subtitle"}>Subtitel</label>
                <Input
                    type={"text"}
                    id={"subtitle"}
                    name={"subtitle"}
                    value={subTitle}
                    placeholder={"Voer subtitel in"}
                    onChange={(event) => setSubTitle(event.target.value)}
                />

                <label htmlFor={"author"}>Auteur</label>
                <Input
                    type={"text"}
                    id={"author"}
                    name={"author"}
                    value={author}
                    placeholder={"Voer jouw naam in"}
                    onChange={(event) => setAuthor(event.target.value)}
                />

                <label htmlFor={"blogpost"}>Bericht</label>
                <Textarea
                    name={"blogpost"}
                    placeholder={"Schrijf hier een bericht"}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                />

                <button type="submit">
                    Verzend

                </button>

            </form>

        </div>
    )
}

export default BlogpostPage;