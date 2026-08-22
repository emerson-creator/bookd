import { useEffect } from "react";
import Router from "next/router";
import { useRequest } from "../../hooks/use-request";

export default function SignOut() {
  const { request } = useRequest({
    url: "/api/users/signout",
    method: "post",
    body: {},
    onSuccess: () => Router.push("/"),
  });
  useEffect(() => {
    request();
  }, [request]);
}
