import CardUser from "../../components/CardUser";

const Users = () => {
  // Example user data - replace with actual data fetching logic
  const users = [
    { id: 1, name: "User 1", avatar: "https://upload.wikimedia.org/wikipedia/commons/3/37/Netflix_smiley_face_avatar.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" },
    { id: 2, name: "User 2", avatar: "https://i.pinimg.com/474x/5b/50/e7/5b50e75d07c726d36f397f6359098f58.jpg" },
    { id: 3, name: "User 3", avatar: "https://i.pinimg.com/originals/61/54/76/61547625e01d8daf941aae3ffb37f653.png" }
  ];

  return (
    <main className="PaginaUsuarios">
      <h1>Quem está assistindo?</h1>
      <div className="users">
        {users.map(user => (
          <CardUser key={user.id} user={user} />
        ))}
      </div>
    </main>
  );
}

export default Users;