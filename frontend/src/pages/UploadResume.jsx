import { useState } from "react";
import axios from "axios";

export default function UploadResume(){

 const [resume,setResume] = useState("");
 const [jd,setJD] = useState("");
 const [result,setResult] = useState(null);

 const analyze = async ()=>{

  const res = await axios.post(
   "http://localhost:5000/api/resume/optimize",
   {resume, jobDescription:jd}
  );

  setResult(res.data);

 };

 return(

  <div>

   <h2>CareerForge Pro</h2>

   <textarea
    placeholder="Paste Resume"
    onChange={(e)=>setResume(e.target.value)}
   />

   <textarea
    placeholder="Paste Job Description"
    onChange={(e)=>setJD(e.target.value)}
   />

   <button onClick={analyze}>Analyze Resume</button>

   {result && (

    <div>

     <h3>ATS Score: {result.atsScore}%</h3>

     <p>{result.optimizedResume}</p>

    </div>

   )}

  </div>

 )

}