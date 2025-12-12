import { Row, Col, Typography } from 'antd';
import { useAuth } from '../../../context/Auth';
const { Title } = Typography;

const Hero = () => {
  const {user} = useAuth();
  return (
    <div className='py-5'>
      <div className="container mx-auto">
        <Row>
          <Col span={24}>
            <Title className="text-center">Hero section</Title>
            <Title level={2} className="text-center">UID: {user.uid}</Title>
            <Title level={2} className="text-center">NAME: {user.name}</Title>
            <Title level={2} className="text-center">EMAIL {user.email}</Title>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Hero;
