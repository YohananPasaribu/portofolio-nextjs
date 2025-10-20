import Link from "next/link";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function NavbarComp() {
return (
    <Navbar bg="dark" variant="dark" expand="lg">
    <Container>
        <Navbar.Brand href="/">MyPortfolio</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
        <Nav className="ms-auto">
            <Link href="/" passHref className="nav-link">Home</Link>
            <Link href="/about" passHref className="nav-link">About</Link>
            <Link href="/projects" passHref className="nav-link">Projects</Link>
            <Link href="/contact" passHref className="nav-link">Contact</Link>
        </Nav>
        </Navbar.Collapse>
    </Container>
    </Navbar>
);
}
