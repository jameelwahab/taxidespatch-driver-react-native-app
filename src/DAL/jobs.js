import invokeApi from "../functions/invokeApi";

export const JOBS_LIST = ({ data, navigation, page = undefined, limit = 10 }) => invokeApi({
	path: `api/driver/list_driver_jobs?page=${page}&limit=${limit}`,
	method: "POST",
	navigation,
	postData: { ...data },
})

export const JOBS_STATUS = ({ data, navigation }) => invokeApi({
	path: "api/jobs/update_route_status",
	method: "POST",
	navigation,
	postData: data,
})


export const COMPLETE_JOBS = ({ data, navigation }) => invokeApi({
	path: "api/jobs/update_job_status",
	method: "POST",
	navigation,
	postData: data,
})

export const JOB_DETAILS = ({ jobId, navigation }) => invokeApi({
	path: `api/jobs/detail_job/${jobId}`,
	method: "GET",
	navigation,
})


