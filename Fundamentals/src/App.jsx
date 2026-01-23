import ComponentA from "./components/ComponentA";
import PostCard from "./components/PostCard";

function App() {
  return (
    <div>
      <ComponentA username="Harry Potter" />
      <PostCard
        Username="john_doe"
        image="https://picsum.photos/400"
      />
    </div>
  );
}

export default App;
