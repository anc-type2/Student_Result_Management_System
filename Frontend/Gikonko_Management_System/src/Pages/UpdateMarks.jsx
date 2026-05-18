import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const UpdateMark = () => {
  const [marksId, setMarksID] = useState("");
  const [traineeId, setTraineeId] = useState("");
  const [trade, setTrade] = useState("");
  const [moduleName, setModuleName] = useState("");
  const [formativeAssessment, setFormativeAssessment] = useState("");
  const [summativeAssessment, setSummativeAssessment] = useState("");
  const [trainees, setTrainees] = useState([]);

  const navigate = useNavigate();
  const { id } = useParams();

  // GET TRAINEES
  useEffect(() => {
    axios.get("http://localhost:7070/api/gettrainee")
      .then(res => setTrainees(res.data.traineeData))
      .catch(err => console.log(err));
  }, []);

 
  useEffect(() => {
    axios.get(`http://localhost:7070/api/getmark/${id}`)
      .then(res => {
        const data = res.data.mark; 
        console.log(res.data)

        setMarksID(data.marks_id || "");
        setTraineeId(data.Trainee_Id?._id || "");
        setTrade(data.Trade || "");
        setModuleName(data.Module_Name || "");
        setFormativeAssessment(data.Formative_Assessment || "");
        setSummativeAssessment(data.Summative_Assessment || "");
      })
      .catch(err => console.log(err));
  }, [id]);

  // UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:7070/api/updatemarks/${id}`, {
        marks_id: marksId,
        Trainee_Id: traineeId,
        Trade: trade,
        Module_Name: moduleName,
        Formative_Assessment: formativeAssessment,
        Summative_Assessment: summativeAssessment,
      });

      alert("Marks Updated Successfully!");
      navigate("/dashboard/mark-report");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpdate}>
        <center>
          <fieldset className="w-1/4 bg-gray-300 rounded-xl shadow-2xl p-4">

            <input
              type="number"
              placeholder="Marks ID"
              value={marksId}
              onChange={(e) => setMarksID(e.target.value)}
              className="w-full border p-2 rounded-lg mb-2"
            />

            <select
              value={traineeId}
              onChange={(e) => setTraineeId(e.target.value)}
              className="w-full border p-2 rounded-lg mb-2"
            >
              <option value="">-- select trainee --</option>
              {trainees.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.FirstNames} {t.LastName}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Trade"
              value={trade}
              onChange={(e) => setTrade(e.target.value)}
              className="w-full border p-2 rounded-lg mb-2"
            />

            <input
              type="text"
              placeholder="Module Name"
              value={moduleName}
              onChange={(e) => setModuleName(e.target.value)}
              className="w-full border p-2 rounded-lg mb-2"
            />

            <input
              type="number"
              placeholder="Formative /50"
              value={formativeAssessment}
              onChange={(e) => setFormativeAssessment(e.target.value)}
              className="w-full border p-2 rounded-lg mb-2"
            />

            <input
              type="number"
              placeholder="Summative /50"
              value={summativeAssessment}
              onChange={(e) => setSummativeAssessment(e.target.value)}
              className="w-full border p-2 rounded-lg mb-2"
            />

            <button
              type="submit"
              className="w-full bg-green-400 p-2 rounded-lg font-bold"
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard/mark-report")}
              className="w-full mt-2 bg-gray-400 p-2 rounded-lg font-bold"
            >
              Back
            </button>

          </fieldset>
        </center>
      </form>
    </div>
  );
};

export default UpdateMark;