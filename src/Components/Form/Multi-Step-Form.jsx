import React, {useState} from "react";

import Step1 from "../Steps/Step1";
import Step2 from "../Steps/Step2";
import Step3 from "../Steps/Step3";
import Step4 from "../Steps/Step4";
import API from "../../api";
import { toast } from "react-toastify";
 const MultiPartForm = ()=>{
const [current , setCurrent] = useState(1);
const [studentId , setStudentId] = useState(null);
const [loading , setLoading] = useState(false);

const next =()=> setCurrent((nxt)=>nxt+1);
const previous =()=> setCurrent((prev)=>prev-1);

const handleStep1Submit = async (formData) => {
    // formData is a FormData object including profileImage
    try {
      setLoading(true);
      const res = await API.post('/step1', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setStudentId(res.data.studentId);
        next();
      } else {
        toast.error('Error: ' + res.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error('Server error on Step1');
    } finally {
      setLoading(false);
    }
  };

  const handleStep2Submit = async (data) => {
    try {
      setLoading(true);
      await API.post(`/step2/${studentId}`, data);
      next();
    } catch (err) {
      console.error(err);
      toast.error('Server error on Step2');
    } finally {
      setLoading(false);
    }
  };

const handleStep3Submit = async (data) => {
  try {
    setLoading(true);
    // data.educationList ek array hai, isko stringify karke bhejna
    await API.post(`/step3/${studentId}`, {
       educationList: data.educationList
    });
    next();
  } catch (err) {
    console.error(err);
    alert('Server error on Step3');
  } finally {
    setLoading(false);
  }
};


  const handleStep4Submit = async (data) => {
    try {
      setLoading(true);
      const res = await API.post(`/step4/${studentId}`, data);
      if (res.data.success) {
        toast.success('Student enrollment completed!');
      } else {
        alert('Error on final step');
      }
    } catch (err) {
      console.error(err);
      toast.error('Server error on Step4');
    } finally {
      setLoading(false);
    }
  };
    return(
        <>
             <div>
      <div style={{ marginBottom: 10 }}>
        Step {current} of 4
      </div>

      {current === 1 && <Step1 onSubmit={handleStep1Submit} loading={loading} /> }
      {current === 2 && <Step2 onSubmit={handleStep2Submit} onBack={previous} /> }
      {current === 3 && <Step3 onSubmit={handleStep3Submit} onBack={previous} /> }
      {current === 4 && <Step4 onSubmit={handleStep4Submit} onBack={previous} /> }

      <div style={{ marginTop: 20 }}>
        {studentId && <div>Student ID: {studentId}</div>}
      </div>
    </div>
   
        </>
    )
}
export default MultiPartForm