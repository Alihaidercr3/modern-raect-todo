import { Row, Col, Typography } from 'antd';
const { Title } = Typography;

const Hero = () => {
  return (
    <div className='py-5'>
      <div className="container mx-auto">
        <Row>
          <Col span={24}>
            <Title className="text-center">Hero section</Title>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Hero;
