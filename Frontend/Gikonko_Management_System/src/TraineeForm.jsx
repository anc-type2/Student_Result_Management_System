import React from 'react'
import { useState } from 'react';
import axios from "axios"

const TraineeForm = () => {
    const [trainId, setTrainId] = useState(0);
    const [ firstName, setFirstName] = useState("");
    const [ lastName, setLastName] = useState("");
    const [ gender, setGender] = useState("");
    const [ tradeId, setTradeId] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
      await axios.post("http://localhost:7070/api/trainee",{
            Trainee_Id: Number(trainId),
            FirstNames: firstName,
            LastName: lastName,
            Gender: gender,
            Trade_Id: tradeId
})
            console.log("Empployee Created Successfully !!!")
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <center>
                <fieldset>
                    <div>
                        <label htmlFor="Trainee_Id">Trainee Id</label><br />
                        <input type="number" placeholder='Enter Trainer Id' onChange={(e) => setTrainId(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="FirstNames">First Names</label><br />
                        <input type="text" placeholder='Enter First Name' onChange={(e) => setFirstName(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="LastName">Last Name</label><br />
                        <input type="text" placeholder='Enter Last Name' onChange={(e) => setLastName(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Gender">Gender</label><br />
                        <input type="text" placeholder='Enter Trainer Gender' onChange={(e) => setGender(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Trade_Id">Trade Id</label><br />
                        <input type="text" placeholder='Enter Trade Id' onChange={(e) => setTradeId(e.target.value)} />
                    </div>
                    <div>
                        <button type="submit">Register</button>
                    </div>
                </fieldset>
            </center>
        </form>
    </div>
  )
}

export default TraineeForm;