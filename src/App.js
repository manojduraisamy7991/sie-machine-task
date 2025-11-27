import { useState, useEffect } from "react";
import UserList from "./UserList";
import UserPost from "./UserPost";

const USER_LIST_GET_API = "https://jsonplaceholder.typicode.com/users";
const USER_POST_POST_API = "https://jsonplaceholder.typicode.com/posts";

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [postId, setPostId] = useState(null);
  const [postData, setPostData] = useState([]);
  const [close, setClose] = useState(false);

  useEffect(() => {
    if (postId == null) {
      getUserList();
    } else {
      getUserPost();
    }
  }, [postId]);

  // User API Fetch
  const getUserList = async () => {
    setLoading(true);
    try {
      const response = await fetch(USER_LIST_GET_API);
      const data = await response.json();
      setData(data);
    } catch {
    } finally {
      setLoading(false);
    }
  };
  // Post API Fetch
  const getUserPost = async () => {
    try {
      const response = await fetch(USER_POST_POST_API);
      const data = await response.json();

      const filterPost = data.filter((_val) => {
        return _val.userId == postId;
      });
      setPostData(filterPost);
    } catch {
    } finally {
    }
  };

  if (loading) {
    return <div>User List Loading...</div>;
  }
  if (data.length === 0) {
    return <div>User List Empty...</div>;
  }

  const handleSearch = (e) => {
    const value = e.target.value;

    if (value) {
      const serachData = data.filter((_val) => {
        return _val.name === value || _val.email === value;
      });
      if (serachData.length !== 0) {
        setData(serachData);
      }
    } else {
      getUserList();
    }
  };

  const onClose = () => {
    setPostId(null);
    setPostData([]);
  };

  return (
    <div className="App">
      <input name="search" placeholder="seach.." onChange={handleSearch} />
      {postId !== null && <UserPost data={postData} onClose={onClose} />}
      <h1>User List</h1>
      <UserList data={data} setPostId={setPostId} />
    </div>
  );
}
