import { useParams, Link } from "react-router";
import { posts } from "../data/posts";

export default function PostView() {
  const { postId } = useParams();

  const post = posts.find((p) => p.id === Number(postId));

  if (!post) {
    return (
        <div>
            <h2>Post not found</h2>
            
                <Link
                    to="/"
                    style={{
                    display: "inline-block",
                    marginTop: "20px",
                    padding: "10px 20px",
                    background: "#007bff",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                    }}
                >
                    Return to Feed
                </Link>
            </div>
    );
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          background: "#007bff",
          color: "white",
          textDecoration: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        Return to Feed
      </Link>
    </div>
  );
}
