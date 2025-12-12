import { Form, Input, Button, Card } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useState } from "react";
const initialState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};
const Register = () => {
  const [state, setState] = useState(initialState);
  const [isProcessing, setIsProcessing] = useState(false);
  const handlechange = (e) => setState(s => ({ ...s, [e.target.name]: e.target.value }))
  const handleRegister = (e) => {
    e.preventDefault();
    let { name, email, password, confirmPassword } = state;
    name = name.trim();
    if (name.length < 3) { return window.notify.error("error", "Please enter your valid Name") }
    if (!window.isValidEmail(email)) { return window.notify.error("error", "Invalid email") }
    if (password.length < 6) { return window.notify.error("error", "Pasword must be at least 6 characters long") }
    if (confirmPassword != password) { return window.notify.error("error", "Pasword not match") }
    const user = { uid: window.getRandomId(), name, email, password, status: "active", role: "customer" };
    setIsProcessing(true);
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
 let isUserFound   = users.find(u => u.email == email);
if (isUserFound) {
   window.notify.error("Error", "User with this email already exists");
   setIsProcessing(false);
   return;
} 
    setTimeout(() => {
      setIsProcessing(false);
      window.notify.success("Success", "Account created successfully");
      setState(initialState);
    }, 500);
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-[#2c3e50] to-[#bdc3c7] p-4">
      <Card className="w-full max-w-md shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        <Form layout="vertical" onSubmitCapture={handleRegister}>
          <Form.Item
            label="Full Name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input
              size="large"
              placeholder="enter your full name"
              name="name"
              onChange={handlechange}
              className="w-full px-4 py-3 text-sm bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-grey-200! focus:border-grey-200! focus:shadow-md! transition-all duration-200 hover:shadow-xl"
              prefix={<UserOutlined />}
              value={state.name}
            />
          </Form.Item>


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


          <Form.Item
            label="Confirm Password"
          >
            <Input.Password
              name="confirmPassword"
              value={state.confirmPassword}
              onChange={handlechange}
              size="large"
              className="w-full px-4 py-3 text-sm bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-grey-200 focus:border-grey-200 focus:shadow-md transition-all duration-200 hover:shadow-xl"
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
              Register
            </Button>
          </Form.Item>


          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-blue-600 hover:underline">
              Login
            </Link  >
          </p>
        </Form>
      </Card>
    </div>
  )
}

export default Register
