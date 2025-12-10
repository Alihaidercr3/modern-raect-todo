import React from 'react';
import { Spin } from 'antd';

const Loader = () => {
    
    return (
     <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
      <span className="loader"></span>
    </div>  
    );
};

export default Loader;