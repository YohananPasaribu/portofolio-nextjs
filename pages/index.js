import Link from "next/link";
import { Container, Button } from "react-bootstrap";

export default function Home() {
  return (
    <div className="bg-light text-dark min-vh-100">
      <Container className="text-center py-5">
        <h1 className="display-4 fw-bold">Hi, Nama saya  Yohanan 👋</h1>
        <p className="lead">Web Developer yang bisa menggunakan Next.js and Bootstrap.</p>
        <Link href="/projects" passHref>
          <Button variant="primary" className="mt-3">View My Projects</Button>
        </Link>
      </Container>
    </div>
  );
}
