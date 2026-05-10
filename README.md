# Multi-Page-Layout-for-the-Blog-App

This project transforms a static blog into a functional Multi‑Page Application (MPA) using Remix’s file‑based routing and React Router v7.
The application includes a Home feed, an About page, and dynamic Post pages that load content based on URL parameters.


## Test cases
### Normal Test Cases
Normal Case 1 — Navigation from Home Feed  
A user loads the Home page, clicks a post title, and is taken to the correct post page. The post content displays correctly, and the “Return to Feed” link brings the user back to the Home page.

Normal Case 2 — Direct URL Entry  
A user types /post/2 directly into the browser. The page loads Post #2 without requiring prior navigation, and the layout remains intact.

Normal Case 3 — Navigation from About Page  
A user visits /about, returns to the Home page, selects a post, and views its content. All routes behave consistently throughout the navigation flow.

### Edge Test Cases
Edge Case 1 — Non‑existent Numeric ID  
A user visits /post/999. Since no post matches this ID, the app displays “Post not found” and provides a working link back to the feed.

Edge Case 2 — Non‑numeric ID  
A user visits /post/abc. The invalid parameter results in a fallback UI with “Post not found,” and the app remains stable.

Edge Case 3 — Browser Back Navigation  
A user visits a post page and presses the browser’s Back button. The app returns to the previous page without errors or broken state.

### Dynamic Post Logic
The dynamic post page uses useParams() to extract the postId from the URL.
The application searches the posts array for a matching ID.
If a match is found, the post content is displayed.
If not, the component renders a fallback UI with a “Post not found” message and a link back to the Home feed.

This ensures the app never crashes due to undefined data or malformed URLs.