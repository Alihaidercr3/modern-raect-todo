import { notification } from "antd";
window.getRandomId = ()=> Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
window.isValidEmail= email =>/^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/.test(email);

notification.config({
  placement: "top",
  duration: 3,
});

const notify = {
  success(title, description) {
    notification.success({ title, description });
  },
  error(title, description) {
    notification.error({ title, description });
  },
  warning(title, description) {
    notification.warning({ title, description });
  },
  info(title, description) {
    notification.info({ title, description });
  },
};
window.notify = notify;
export default notify;