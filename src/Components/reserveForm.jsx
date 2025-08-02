
// styles
import '../Styles/reservationTable.css'

// other react
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';

//Reserve Table
export default function ReserveForm() {

const dateMark = useRef(null);
const nav = useNavigate();

const [formInfo, setInfo] = useState({
    tableHolder : "",
    dateGet : "Choose Date...",
    strength : "",
    events : "",
    slots : "",
})

// date handler
const handleDate = () => {
dateMark.current.click();
}

const handleChange = (e) => {
    const {name, value} = e.target;
    setInfo((...prev)=>({
        ...prev,
        [name]: value
    }))
}

// handlesubmit 
const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formInfo)
    nav("/")
}

    return(
        <main className="reserve-table">
        <h1>RESERVE YOUR DESIRED TABLE NOW!</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Name: </label>
                <input onChange={handleChange} value={formInfo.tableHolder} type="text" name="tableHolder" id="name" placeholder="who is the table holder?"/>
            </div>
            <div>
                <label htmlFor="date">Date: </label>
                <div className='dateShift'>
                <span onClick={handleDate}> {formInfo.dateGet} </span>
                <input ref={dateMark} onChange={handleChange} value={formInfo.dateGet} type="date" name="dateGet" id="date" placeholder="Choose the date..." />
                </div>
            </div>
            <div>
                <label htmlFor="strength">Strength: </label>
                <input onChange={handleChange} value={formInfo.strength} type="text" name="strength" id="strength" placeholder="What's the total strength, including from 4years"/>
            </div>
            <div className="dropdowns">
                <label htmlFor="slots">Timings: </label>
                <select onChange={handleChange} value={formInfo.slots} name="slots" id="slots">
                    <option value="notSelected" disabled> Available Slots </option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="17:00">05:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                    <option value="19:00">07:00 PM</option>
                </select>
            </div>
            <div className="dropdowns">
                <label htmlFor="event">Occasions:</label>
                <select onChange={handleChange} value={formInfo.events} name="events" id="event">
                    <option value="notselected" disabled>What type of event???</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Dinner">Special Dinner</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            {/* reserve now */}
            <button type="submit">Reserve Now!</button>
        </form>
        </main>
    )
}