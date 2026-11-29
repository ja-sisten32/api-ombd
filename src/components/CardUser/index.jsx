
import { Link } from "react-router-dom";

const CardUser = ({ user }) => {
  return (
    <Link className="user-card" to="/home">
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
    </Link>
  );
}

export default CardUser;