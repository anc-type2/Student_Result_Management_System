import React from 'react'
import { useState,  useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MarkReport = () => {
    const navigate = useNavigate();

    const [marks, setMarks] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:7070/api/getmark")
        .then(res => {
            setMarks(res.data.markData);
        })
        .catch((err) => console.log(err))
    },[]);
const handleDelete= async (id) => {
    try {
        await axios.delete(`http://localhost:7070/api/deletemark/${id}`)
        alert("Deleted Successfuly !!!")

        setMarks(prev => prev.filter(item => item._id !== id));
    } catch (error) {
        console.log(error)
    }
}
    

  return (
    <div className="mt-25">
        <table border="1"  className="w-full border border-gray-300 shadow-md rounded-lg overflow-hidden">
           <thead className="bg-blue-500 text-white">
            <tr className="text-center hover:bg-gray-100 transition">
                <th  className="p-3 border">MARKS ID</th>
                <th  className="p-3 border">TAINEE ID</th>
                <th  className="p-3 border">TRADE</th>
                <th  className="p-3 border">MODULE NAME</th>
                <th  className="p-3 border">FORMATIVE ASSESSMENT</th>
                <th  className="p-3 border">SUMMATIVE ASSESSMENT</th>
                <th  className="p-3 border">TOTAL MARKS</th>
                <th  className="p-3 border">DECISION</th>
                <th  className="p-3 border">ACTION</th>
            </tr>
           </thead>
           <tbody className="bg-white">
            {marks.map((m) => (
                <tr key={m._id} className="text-center hover:bg-gray-100 transition">
                    <td className="p-2 border">{m.marks_id}</td>
                    <td className="p-2 border">{m.Trainee_Id?.FirstNames} {m.Trainee_Id?.LastName}</td>
                    <td className="p-2 border">{m.Trade}</td>
                    <td className="p-2 border">{m.Module_Name}</td>
                    <td className="p-2 border">{m.Formative_Assessment}</td>
                    <td className="p-2 border">{m.Summative_Assessment}</td>
                    <td className="p-2 border">{m.Total_Marks}</td>
                    <td className="p-2 border">{m.Decision}</td>
                    <td className="p-2 border gap-3">
                    <button type="submit" onClick={() => navigate(`/dashboard/update-mark/${m._id}`)}
                    className="bg-green-400 rounded p-2 w-19 cursor-pointer hover:bg-green-600">Edit</button>
                    <button type="submit" onClick={() => handleDelete(m._id)}
                    className="bg-red-400 rounded p-2 w-19 cursor-pointer hover:bg-red-600">Delete</button>
                    </td>


                </tr>
            ))}
           </tbody>
        </table>
    </div>
  )
}

export default MarkReport;