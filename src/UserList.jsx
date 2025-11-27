export default function UserList(props) {
  const { data, setPostId } = props;
  return (
    <div className="List">
      {data.map((_user) => {
        return (
          <div key={_user.id}>
            <div style={{ border: "1px solid black" }}>
              <p>Name - {_user.name} </p>
              <p>Email -{_user.email} </p>
              <p>city - {_user.address.city} </p>
              <button
                onClick={() => {
                  setPostId(_user.id);
                }}
              >
                View Post
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
