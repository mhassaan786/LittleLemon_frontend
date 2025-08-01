
// styles
import '../Styles/reservationTable.css'

//Reserve Table
export default function ReserveForm() {

    return(
        <main className="reserve-table">
        <h1>RESERVE YOUR DESIRED TABLE NOW!</h1>
        <form>
            <div>
                <label htmlFor="name">Name: </label>
                <input type="text" name="name" id="name" placeholder="who is the table holder?"/>
            </div>
            <div>
                <label htmlFor="date">Date: </label>
                <input type="date" name="date" id="date" placeholder="Choose the date..."/>
            </div>
            <div>
                <label htmlFor="strength">Strength: </label>
                <input type="text" name="strength" id="strength" placeholder="What's the total strength, including from 4years"/>
            </div>
            <div className="dropdowns">
                <label htmlFor="slots">Timings: </label>
                <select name="slots" id="slots">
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
                <select name="event" id="event">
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