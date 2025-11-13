import logo from './logo.svg';
import './App.css';
import { Card } from './Card';
import contacts from './Contacts.js';
function App() {
  return (
      <div className="App">
          <h1 className="heading">My Contacts</h1>
          <Card
              name={contacts[0].name}
              email={contacts[0].email}
              phone={contacts[0].phone}
          />
          <Card
              name={contacts[1].name}
              email={contacts[1].email}
              phone={contacts[1].phone}
          />
          <Card
              name={contacts[2].name}
              email={contacts[2].email}
              phone={contacts[2].phone}
          />

    </div>
  );
}

export default App;
