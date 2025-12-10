import { Row, Col,  Typography } from 'antd';
const { Title } = Typography;
const Nopage = () => {
  return (
    <div className='py-5'>
    <div className="container">
     <Row>
        <Col span={24} >  
        <Title level={1} className="text-center">404 page not found
        </Title>
        </Col >
     </Row>
    </div>
    </div>

  )
}

export default Nopage
