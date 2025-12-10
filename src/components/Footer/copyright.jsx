import { Row, Col } from "antd";
import Typography from "antd/es/typography/Typography";
const{Paragraph}=Typography;
const Copyright = () => {
    const year=new Date().getFullYear();
  return (
  <footer className="bg-blue-200 py-2  w-full">
    <div className="container mx-auto">
        <Row>
            <Col span={24}>
            <Paragraph className="text-center text-gray-600 mb-0!">
                &copy;{year}.All Rights Reserved.
            </Paragraph>
            </Col>
        </Row>
    </div>
  </footer>
  )

}

export default Copyright
