import eventContext from "../Context/eventContext";
import {  Link} from 'react-router-dom'
import { useContext, useState } from "react";
import { FaRegStar } from "react-icons/fa";

function EventInfo(){
    const {eventName,organiserName, setEventName,setOrganiserName} = useContext(eventContext);
    const [events,setevents]=useState([]);

    function handleEventOnChange(event){
        setEventName(event.target.value);

    }

    function handleOrganiserOnChange(event){
        setOrganiserName(event.target.value);

    }

    function handleSave(){
        let newevents={eventName , organiserName}
        setevents([...events,newevents])
    }

    function handleDelete(index){
        let deleted=events.filter((_,i)=>i!=index);
        setevents(deleted);
    }

    return(
        <>
        <h4><FaRegStar /> Event Name</h4>
        <input type="text" value={eventName} onChange={handleEventOnChange} style={{height:"25px"}}></input>

        <h4>Organizer Name</h4>
        <input type="text" value={organiserName} onChange={handleOrganiserOnChange} style={{height:"25px"}}></input><br></br><br></br>

        <button onClick={handleSave} style={{height:"25px"}}>Save Event Info</button><br></br><br></br>

        {/* <ul> */}
            {events.map((events,index)=>(
                <li style={{listStyle:"none"}}><li><b>Event Name : </b>{events.eventName} </li><li><b>Organize by :  </b>{events.organiserName}</li>
                <button onClick={()=>handleDelete(index)} style={{height:"25px"}}>Delete</button><br></br><br></br>
            </li>))}<br></br>
        {/* </ul> */}

        <Link to="/" >Back To Check In</Link>

        </>
    )
}
export default EventInfo;