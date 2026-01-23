import ComponentA from "./components/ComponentA";
import PostCard from "./components/PostCard";
import UseContextA from "./components/UseContextA";

function App() {
  return (
    <div>
      <ComponentA username= "harry potter" />
      <UseContextA />
      <PostCard
        Username="john_doe"
        image="https://picsum.photos/400"
      />
    </div>
  );
}

export default App;
