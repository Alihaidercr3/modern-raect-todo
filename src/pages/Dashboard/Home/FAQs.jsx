import { Row, Col,  Typography } from 'antd';
const { Title } = Typography;
const FAQs = () => {
  return (
    <div className='py-5'>
    <div className="container mx-auto">
     <Row>
        <Col span={24} >  
        <Title className="text-center">FAQs section</Title>
        </Col >
     </Row>
    </div>
    </div>

  )
}

export default FAQs
