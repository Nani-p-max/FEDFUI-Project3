import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const scheduleData = [
    { day: 'Mon', slots: ['25EC2101E-L - S-2 -RoomNo-L303', '25EC2101E-L - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303', '25CS1201E-S - S-2 -RoomNo-L303', '25CS1201E-S - S-2 -RoomNo-L303'] },
    { day: 'Tue', slots: ['25MT1205E-L - S-2 -RoomNo-L303', '25MT1205E-L - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303', '25CS1201E-S - S-2 -RoomNo-L303', '25CS1201E-S - S-2 -RoomNo-L303'] },
    { day: 'Wed', slots: ['25SC1204E-L - S-2 -RoomNo-L303', '25SC1204E-L - S-2 -RoomNo-L303', '25EC2101E-S - S-2 -RoomNo-L303', '25EC2101E-S - S-2 -RoomNo-L303', '25UC1204E-P - S-2 -RoomNo-L303', '25UC1204E-P - S-2 -RoomNo-L303'] },
    { day: 'Thu', slots: ['25SC1204E-P - S-2 -RoomNo-L303', '25SC1204E-P - S-2 -RoomNo-L303', '25EC2101E-S - S-2 -RoomNo-L303', '25EC2101E-S - S-2 -RoomNo-L303', '25UC1204E-P - S-2 -RoomNo-L303', '25UC1204E-P - S-2 -RoomNo-L303'] },
    { day: 'Fri', slots: ['25MT1205E-P - S-2 -RoomNo-L303', '25MT1205E-P - S-2 -RoomNo-L303', '25CS1201E-P - S-2 -RoomNo-L303', '25CS1201E-P - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303'] },
    { day: 'Sat', slots: ['25MT1205E-P - S-2 -RoomNo-L303', '25MT1205E-P - S-2 -RoomNo-L303', '25CS1201E-P - S-2 -RoomNo-L303', '25CS1201E-P - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303', '25SC1204E-S - S-2 -RoomNo-L303'] },
  ]

  return (
    <div className="schedule-container">
      <h1>Class Schedule</h1>
      <table className="schedule-table" >
        <thead>
          <tr>
            <th>Day</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
          </tr>
        </thead>
        <tbody>
          {scheduleData.map((row, index) => (
            <tr key={index}>
              <td className="day-cell"><strong>{row.day}</strong></td>
              {row.slots.map((slot, slotIndex) => (
                <td key={slotIndex} className="slot-cell">{slot}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
