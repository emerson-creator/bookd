import axios from "axios";
import { useState } from "react";

export const useRequest = ({ url, method, body, onSuccess }) => {
  const [errors, setErrors] = useState(null);
  const [data, setData] = useState(null);

  const request = async () => {
    try {
      setErrors(null);
      const res = await axios({
        url,
        method,
        data: body,
      });
      setData(res.data);
      if (onSuccess) {
        onSuccess(res.data);
      }
    } catch (err) {
      setErrors(err.response.data.errors);
    }
  };

  return { data, errors, request };
};
