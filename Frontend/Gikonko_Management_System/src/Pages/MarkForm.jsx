import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';

const MarkForm = () => {
    const [marksId, setMarksID] = useState("");
    const [traineeId, setTraineeId] = useState("");
    const [trade, setTrade] = useState("");
    const [moduleName, setModuleName] = useState("")
    const [formativeAssessment, setFormativeAssessment] = useState(0);
    const [summativeAssessment, setSummativeAssessment] = useState(0);
    const [trainees, setTrainees] = useState([]);

            useEffect(() => {
            axios.get("http://localhost:7070/api/gettrainee")
            .then(res => {
                setTrainees(res.data.traineeData);
            })
            .catch(err => {
                console.log(err)
            })
        }, []);
    

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        await axios.post("http://localhost:7070/api/marks",{
            marks_id:marksId,
            Trainee_Id:traineeId,
            Trade:trade,
            Module_Name:moduleName,
            Formative_Assessment:formativeAssessment,
            Summative_Assessment:summativeAssessment,

        })
        alert("Marks Saved Successsfuly !!!")
    }



  return (
    <div>
        <form onSubmit={handleSubmit}>
            <center>
                <fieldset className="w-1/4 bg-gray-300 rounded-xl shadow-2xl p-4">
                    <div>
                        <label htmlFor="marks_id" className="font-bold">Marks Id</label><br />
                        <input type="number" placeholder='Enter Marks ID' className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                         onChange={(e) => setMarksID(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Trainee_Id" className="font-bold">Trainee Id</label><br />
                        <select className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setTraineeId(e.target.value)}>
                            <option value="">--select trainee--</option>
                            {trainees.map((t) => (
                                <option key={t._id} value={t._id}>
                                    {t.FirstNames} {t.LastName}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="Trade" className="font-bold">Trade</label><br />
                        <input type="text" placeholder='Enter Trade ' className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setTrade(e.target.value)}  />
                    </div>
                    <div>
                        <label htmlFor="Module_Name" className="font-bold">Module Name</label><br />
                        <input type="text" placeholder='Enter Module Name' className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                         onChange={(e) => setModuleName(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Formative_Assessment" className="font-bold">Formative Assessment /50</label><br />
                        <input type="number" placeholder='Enter Formative Assessment Marks' className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setFormativeAssessment(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Summative_Assessment" className="font-bold">Summative Assessment /50</label><br />
                        <input type="number" placeholder='Enter Summative Assessment Marks' className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        onChange={(e) => setSummativeAssessment(e.target.value)} />
                    </div>
                    <div>
                        <button type="submit" className="w-full border border-green-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 mt-6 py-3  bg-green-400 cursor-pointer font-bold">+ Add</button>
                    </div>
                    

                </fieldset>
            </center>
        </form>
    </div>
  )
}

export default MarkForm;