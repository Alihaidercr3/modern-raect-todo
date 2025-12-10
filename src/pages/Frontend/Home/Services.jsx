import { Row, Col,  Typography } from 'antd';
const { Title } = Typography;
const Services = () => {
  return (
    <div className='py-5'>
    <div className="container mx-auto">
     <Row>
        <Col span={24} >  
        <Title className="text-center">Services section</Title>
        </Col >
     </Row>
    </div>
    </div>

  )
}

export default Services
