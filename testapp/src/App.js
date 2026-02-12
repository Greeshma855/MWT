import './App.css';
import InstagramCard from './components/InstagramCard';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Instagram-Style Card Demo</h1>
        <div className="cards-container">
          <InstagramCard
            author="Sarah Chen"
            caption="Beautiful sunset at the beach! 🌅 #nature #photography"
            image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=500&fit=crop"
          />
        </div>
      </header>
    </div>
  );
}

export default App;
