export default function UserPost(props) {
  const { data, onClose } = props;
  return (
    <div className="List">
      <h4>User Post </h4>
      <button
        onClick={() => {
          onClose();
        }}
      >
        Close Tab
      </button>
      {data.map((_user) => {
        return (
          <div key={_user.id}>
            <div style={{ border: "1px solid black" }}>
              <p>Post ID - {_user.userId} </p>
              <p>Title -{_user.title} </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
