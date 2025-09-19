import './App.css'
import DancingCat from './components/DancingCat'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>댄싱 고양이 🐱</h1>
        <p>고양이와 함께 춤춰보세요!</p>
      </header>
      <main>
        <DancingCat />
      </main>
    </div>
  )
}

export default App
