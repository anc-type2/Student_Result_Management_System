import React from 'react'
import { useState, useEffect } from 'react';
import axios from "axios"

const TraineeForm = () => {
    const [trainId, setTrainId] = useState(0);
    const [ firstName, setFirstName] = useState("");
    const [ lastName, setLastName] = useState("");
    const [ gender, setGender] = useState("");
    const [ tradeId, setTradeId] = useState("");
    const [trade, setTrade] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:7070/api/gettrade")
        .then(res => {
            setTrade(res.data.tradeData)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
      await axios.post("http://localhost:7070/api/trainee",{
            Trainee_Id: trainId,
            FirstNames: firstName,
            LastName: lastName,
            Gender: gender,
            Trade_Id: tradeId
})
            alert("Trainee Created Successfully !!!")
        } catch (error) {
            console.log(error)
        }
    }


  return (
    <div>
        <form onSubmit={handleSubmit}>
            <center>
                <fieldset className="w-1/4 bg-gray-300 rounded-xl shadow-2xl p-4">
                <h1 className="mt-2 font-bold">TRAINEE REGISTRATION FORM</h1>
                    <div className="mt-3">
                        <label htmlFor="Trainee_Id" className="mt-3 font-bold">Trainee Id</label><br />
                        <input type="number" placeholder='Enter Trainer Id'  className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setTrainId(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="FirstNames" className="font-bold">First Names</label><br />
                        <input type="text" placeholder='Enter First Name'  className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                         onChange={(e) => setFirstName(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="LastName" className="font-bold">Last Name</label><br />
                        <input type="text" placeholder='Enter Last Name'  className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setLastName(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Gender" className="font-bold">Gender</label><br />
                        <input type="text" placeholder='Enter Trainer Gender'  className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setGender(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Trade_Id" className="font-bold">Trade Id</label><br />
                        <select  className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setTradeId(e.target.value)} >
                            <option value="">--select trade--</option>
                            {trade.map((tr) => (
                                <option key={tr._id} value={tr._id}>
                                    {tr.TradeName}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div  className="w-full border border-green-400 p-2 rounded-lg focus:outline-none focus:ring-2 font-bold focus:ring-blue-400 mt-6 py-3  bg-green-400 cursor-pointer "> 
                        <button type="submit">Register</button>
                    </div>
                </fieldset>
            </center>
        </form>
    </div>
  )
}

export default TraineeForm;