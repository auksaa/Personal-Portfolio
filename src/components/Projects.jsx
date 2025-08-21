import { Container, Row, Col,Nav, TabContent, TabContainer, TabPane } from 'react-bootstrap';
import { ProjectCard } from './ProjectCard';
import projImg1 from '../assets/img/project-img1.png';
import projImg2 from '../assets/img/project-img2.png';
import projImg3 from '../assets/img/project-img3.png';
import colorSharp2 from '../assets/img/color-sharp2.png';


export const Projects = () => {
    const projects = [
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg1,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg2,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg3,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg1,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg2,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg3,
        },
    ];
    return (
        <section className="project" id="projects">
            <Container>
                <Row>
                    <Col>
                        <h2>Projects</h2>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, in. A blanditiis minus vitae doloribus dicta accusamus ullam voluptatibus cum excepturi, quisquam laboriosam est distinctio hic eos cumque, magni vero.
                        </p>
                        <TabContainer id="projects-tabs" defaultActiveKey="first">
                            <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                                <Nav.Item>
                                    <Nav.Link eventKey="first">Tab 1</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="second">Tab 2</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="third">Tab 3</Nav.Link>
                                </Nav.Item>
                            </Nav>
                            <TabContent>
                                <TabPane eventKey="first">
                                    <Row>
                                        {
                                            projects.map((projects, index) => {
                                                return (
                                                    <ProjectCard 
                                                        key={index}
                                                        {...projects}
                                                    />
                                                )
                                            })
                                        }
                                    </Row>
                                </TabPane>
                                <TabPane eventKey="second">Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti ratione aliquid reprehenderit ex, iusto esse velit facilis dolore nam architecto in voluptas quis distinctio, dolorum dolores, itaque quidem illum minus!</TabPane>
                                <TabPane eventKey="third">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusantium nihil odio quos possimus at quis aliquam quisquam? Id sed quasi fugiat itaque repudiandae dolorum molestias! Modi sed laudantium ex nihil?</TabPane>

                            </TabContent>
                        </TabContainer>
                    </Col>
                </Row>
            </Container>
            <img src={colorSharp2} className="background-image-right" />
        </section>
    )
}