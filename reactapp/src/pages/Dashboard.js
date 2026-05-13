
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.setItem('isLoggedIn', 'false');
        navigate('/login');
    };

    return (
        <Container className="mt-5 dashboard">
            <h2 className="text-center mb-4">Dashboard</h2>
            <Row className="g-4">
                <Col md={4}>
                    <Card className="p-4 ui-card text-center rounded-4">
                        <h4 className="mb-3">Attendance</h4>
                        <Button className="btn-gradient btn-elevated fw-bold" onClick={() => navigate('/attendance')}>Go</Button>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="p-4 ui-card text-center rounded-4">
                        <h4 className="mb-3">Reports</h4>
                        <Button className="btn-gradient btn-elevated fw-bold" onClick={() => navigate('/report')}>Go</Button>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="p-4 ui-card text-center rounded-4">
                        <h4 className="mb-3">Employees</h4>
                        <Button className="btn-gradient btn-elevated fw-bold" onClick={() => navigate('/employees')}>Go</Button>
                    </Card>
                </Col>
            </Row>
            <div className="text-center mt-4">
                <Button className="btn-elevated" variant="secondary" onClick={handleLogout}>Logout</Button>
            </div>
        </Container>
    );
}
