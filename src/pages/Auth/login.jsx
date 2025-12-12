import { Form, Input, Button, Card } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/Auth";
const initialState = {
  email: "",
  password: ""
};
const Login = () => {
  const {dispatch} = useAuth();
  const [state, setState] = useState(initialState);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const handlechange = (e) => setState(s => ({ ...s, [e.target.name]: e.target.value }))
  const handleLogin = (e) => {
    e.preventDefault();
    let {email, password} = state;
    setIsProcessing(true);
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u=>u.email==email && u.password==password);
    if (!user) {
       window.notify.error("Error", "Invalid email or password");
      setIsProcessing(false);
     return;
     }  
     setTimeout(() => {
       setIsProcessing(false);
       localStorage.setItem("user", JSON.stringify(user));
       setState(initialState);
       dispatch({isAuth:true,user});
       navigate("/");
       window.notify.success("Success", "Account created successfully");
    }, 500);
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-[#2c3e50] to-[#bdc3c7] p-4">
      <Card className="w-full max-w-md shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <Form layout="vertical" onSubmitCapture={handleLogin}>
          <Form.Item
            label="Email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input
              size="large"
              onChange={handlechange}
              name="email"
              className="w-full px-4 py-3 text-sm bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-grey-200 focus:border-grey-200 focus:shadow-md transition-all duration-200 hover:shadow-xl"
              placeholder="example@mail.com"
              prefix={<MailOutlined />}
              value={state.email}
            />
          </Form.Item>


          <Form.Item
            label="Password"


            rules={[{ required: true, message: "Please enter a password" }]}
          >
            <Input.Password
              value={state.password}
              onChange={handlechange}
              className="w-full px-4 py-3 text-sm bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-grey-200 focus:border-grey-200 focus:shadow-md transition-all duration-200 hover:shadow-xl"
              size="large"
              name="password"
              placeholder="••••••••"
              prefix={<LockOutlined />}
            />
          </Form.Item>
          <Form.Item>
            <Button
              htmlType="submit"
              type="primary"
              
              loading={isProcessing}
              size="large"
              className="w-full px-3 py-1.5 rounded-lg text-white text-sm font-semibold transition duration-300 ease-out transform 
                                       bg-linear-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-600/50 
                                       hover:scale-[1.05] hover:shadow-lg hover:from-gray-700 hover:to-gray-900 active:scale-[0.98] focus:ring-2 focus:ring-gray-700"
            >
              Login
            </Button>
          </Form.Item>


          <p className="text-center text-sm text-gray-600">
            don't have an account?{" "}
            <Link to="/auth/register" className="text-blue-600 hover:underline">
              Create Account
            </Link  >
          </p>
        </Form>
      </Card>
    </div>
  )
}

export default Login;
