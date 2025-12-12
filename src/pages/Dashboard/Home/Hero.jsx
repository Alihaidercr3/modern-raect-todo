import { Row, Col, Typography } from 'antd';
import { useAuth } from '../../../context/Auth';
const { Title } = Typography;

const Hero = () => {
  return (
    <div className='py-5'>
      <div className="container mx-auto">
        <Row>
          <Col span={24}>
            <Title level={1} className="text-center">Hero section</Title>
            
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Hero;   
