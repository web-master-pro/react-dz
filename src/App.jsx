import './App.css'
import Button from './components/Button/Button';
import Header from './components/Header/Header';
import Paragraph from './components/Paragraph/Paragraph';

function App() {
  return (
    <div className="app">
      <Header>Поиск</Header>
      <Button>Искать</Button>
      <Paragraph>Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.</Paragraph>
    </div>
  )
}

export default App;
