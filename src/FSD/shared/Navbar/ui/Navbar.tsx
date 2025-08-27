import { NavLink } from "react-router"
import './Navbar.module.scss'

type HeaderProps = {
    logo: string,
    title: string,
    pages: string[]
}

export default function Navbar({logo, title, pages}: HeaderProps) {
    return(
        <header>
            <img src={logo} alt="Le logo" />
            <h2>{title}</h2>
            <nav>
                {pages.map((page) => (
                    <NavLink
                    key={page}
                    to={`/${page.toLowerCase()}`}
                    className={({ isActive, isPending }) => isPending ? "pending" : isActive ? "active" : "none"}
                    >
                        {page}
                    </NavLink>
                ))}
            </nav>
        </header>
    )
}