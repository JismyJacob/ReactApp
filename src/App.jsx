import {Routes,Route} from 'react-router-dom'
import VisitorPage from './Pages/VisitorPage'
import eventContext from './Context/eventContext'
import { useState } from 'react';
import Container from './Pages/Container';
import EventInfo from './Pages/EventInfo';


function App() {

  const [eventName, setEventName] = useState("Freshers-Party");
  const [organiserName, setOrganiserName] = useState("Jismy");

  const eventInfo = {
    eventName,
    organiserName,
    setEventName,
    setOrganiserName
  };


  return (
    <>
    <eventContext.Provider value={eventInfo}>
      <Container>
      {/* <VisitorPage></VisitorPage> */}
      <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/event" element={<EventInfo />} />
        </Routes>
         </Container>
    </eventContext.Provider>
    </>
  )
}

export default App
