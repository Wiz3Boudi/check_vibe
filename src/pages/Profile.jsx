import { useParams } from "react-router-dom";

export default function Profile() {
  const id = useParams();
  console.log(id);
  return <h1>Hello Welcome to profile page</h1>;
}
