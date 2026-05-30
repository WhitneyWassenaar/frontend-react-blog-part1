import {NavLink} from 'react-router-dom';

function Navigation() {
    return (
        <nav>
            <h3>Title</h3>
            <ul>
                <li><NavLink to="/" className="default-link">Home</NavLink></li>
                <li><NavLink to="/overview" className="default-link">Overview</NavLink> </li>
                <li><NavLink to="/blogpost" className="default-link">New blogposts</NavLink> </li>
            </ul>
        </nav>
    )
}
export default Navigation;