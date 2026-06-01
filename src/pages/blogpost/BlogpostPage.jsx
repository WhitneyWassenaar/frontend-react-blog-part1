import "/src/App.css";
import "./BlogpostPage.css";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import Input from "../../components/Input/Input.jsx";
import Textarea from "../../components/Textarea/Textarea.jsx";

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

    function handleSubmit(e) {
        e.preventDefault();

        const newBlogPost = {
            title,
            subTitle,
            author,
            content: message,
            comments: 0,
            shares : 0,
            created: new Date().toISOString()
        };

        console.log(newBlogPost)

        setSuccess(true);

        setTimeout(() => {
            navigate("/overview");
        }, 2000);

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