import { useContext, useEffect, useRef, useState } from "react";
import { CiUser } from "react-icons/ci";
import eventContext from "../Context/eventContext";
import {  Link} from 'react-router-dom'

function VisitorPage() {

    const [list, setlist] = useState([]);
    const [name, setName] = useState("");
    const [visitorName, setvisitorName] = useState("");
    const inputRef = useRef("");

    useEffect(() => {
    inputRef.current.focus();
        }, []);

        function handleClick() {
        setlist([...list, name]);
        setvisitorName(name);
        console.log(visitorName);
        setName("");

    }
    function handleOnChange(event) {
        setName(event.target.value);
    }

    const {eventName,organiserName} = useContext(eventContext);

    return (
        <>
            <h2><CiUser /> Enter Your Name: </h2>
            <input type="text" placeholder="Enter name" ref={inputRef} value={name} style={{height:"25px"}} onChange={handleOnChange}></input>&nbsp;&nbsp;&nbsp;
            <button onClick={handleClick} style={{height:"25px"}}>Check In</button>
            <h2>Welcome {visitorName} !</h2>

            <div>
                <ul>
                    {list.map((element) => (<li style={{listStyle:"none"}}><b>{element}</b></li>))}
                </ul>
            </div>

            <div>
                <h2>Event: {eventName}</h2>
                <h2>Organizer: {organiserName}</h2>
                {/* <Router>
                    <h4><Link to="/">Go To Event Info</Link></h4>
                    <Routes>
                        <Route path="/" element={<EventInfo></EventInfo>} ></Route>
                    </Routes>
                </Router> */}
                  <Link to="/event" >
                        Go to Event Info →
                    </Link>
            </div>
        </>
    )
}
export default VisitorPage;