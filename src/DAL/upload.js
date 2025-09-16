import invokeApi from '../functions/invokeApi';

export const UPLOAD_SINGAL_IMAGE = ({ file }) =>
  invokeApi({
    path: `api/app_api/upload_single_file`,
    method: 'POST',
    hasToken: true,
    postData: file,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

export const UPLOAD_MULTIPLE_IMAGE = ({ file }) =>
  invokeApi({
    path: `api/app_api/upload_multiple_files`,
    // path: `http://159.223.246.87:4622/api/app_api/upload_multiple_files`,
    method: 'POST',
    // noBaseUrl: true,
    // hasToken: true,
    postData: file,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
