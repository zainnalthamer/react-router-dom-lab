import {useState} from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

import NavBar from './components/NavBar/NavBar';
import MailboxForm from './components/MailboxForm/MailboxForm';
import MailboxList from './components/MailboxList/MailboxList';
import MailboxDetails from './components/MailboxDetails/MailboxDetails';

import './App.css'

function App() {
  const [mailboxes, setMailboxes] = useState([]);

  function addBox({owner, boxSize}) {
    const id = mailboxes.length+1; 
    const newMailbox = {id, owner, boxSize};
    setMailboxes((previous) => [...previous, newMailbox]);
  }

  return (
    <>
      <Router>
        <NavBar />
        <Routes>
          <Route path='/' element={<main><h1>Post Office</h1></main>}></Route>
          <Route path='/mailboxes' element={<MailboxList mailboxes={mailboxes} />}></Route>
          <Route path='/new-mailbox' element={<MailboxForm addBox={addBox} />}></Route>
          <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes} />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;