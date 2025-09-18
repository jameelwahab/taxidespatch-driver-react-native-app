import { routes } from "../navigations/routes";

const notificationHandler = ({ navigation, notification }) => {
  if (notification?.data?.job_id) {
    navigation.navigate(routes.jobsDetail, { jobId: notification.data.job_id });
  }
}

export default notificationHandler