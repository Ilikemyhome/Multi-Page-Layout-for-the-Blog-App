import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div>
      <h1>Blog Feed</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: "10px" }}>
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
