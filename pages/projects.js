import { Container, Row, Col, Card } from "react-bootstrap";

export default function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "Personal portfolio built with Next.js", img: "https://via.placeholder.com/300x200" },
    { title: "E-Commerce UI", desc: "Frontend design for online shop", img: "https://via.placeholder.com/300x200" },
    { title: "Weather App", desc: "Real-time weather information app", img: "https://via.placeholder.com/300x200" },
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Projects</h2>
      <Row>
        {projects.map((p, i) => (
          <Col md={4} key={i} className="mb-4">
            <Card className="shadow-sm">
              <Card.Img variant="top" src={p.img} />
              <Card.Body>
                <Card.Title>{p.title}</Card.Title>
                <Card.Text>{p.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
