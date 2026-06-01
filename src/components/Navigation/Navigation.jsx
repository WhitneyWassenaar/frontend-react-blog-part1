import "./Navigation.css";

import {NavLink} from 'react-router-dom';
import logo from "/src/assets/logo-medium.png";

function Navigation() {

    return (
        <nav className="navigation-bar">
            <img src={logo} alt="Website logo"/>
            <ul>
                <li>
                    <NavLink to="/" className={({isActive})=> isActive=== true ? 'active-link' : 'default-link'}>Home</NavLink>
                </li>
                <li>
                    <NavLink to="/overview" end className={({isActive})=> isActive=== true ? 'active-link' : 'default-link'}>Alle posts</NavLink>
                </li>
                <li>
                    <NavLink to="/new-blogpost"   className={({isActive})=> isActive=== true ? 'active-link' : 'default-link'}>Nieuwe post maken</NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navigation;