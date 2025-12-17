import React from "react";
import PostForm from "./components/PostForm";
import ImageUpload from "./components/ImageInput";
//import Counter from "./counter/Counter";

const App = () => {
  return (
    <div>
      {/* Remove Counter if not needed */}
      {/* <Counter /> */}

      {/* Render the Post Form so it appears on the page */}
      <PostForm />
    </div>
  );
};

export default App;

