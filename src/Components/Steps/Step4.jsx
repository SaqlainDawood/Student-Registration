import React from 'react'
import { MDBRow, MDBCol, MDBInputGroup, MDBIcon,MDBBtn} from 'mdb-react-ui-kit'
import { useState } from 'react'
const Step4 = ({onSubmit , onBack}) => {
      const [enrollmentInfo, setEnrollmentInfo] = useState({
    program: '',
    department: '',
    session: '',
    shift: '',
    campus: '',
  })
   const handleEnrollment = (e) => {
    const { name, value } = e.target;
    setEnrollmentInfo((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
  const submit = (e)=>{
    e.preventDefault();
    onSubmit(enrollmentInfo);
  }
  return (
    <form onSubmit={submit}>
             <>
      <h4 className="mb-3 text-primary">Enrollment Details</h4>

      <MDBRow className="g-3 mb-4">
        <MDBCol md="6">
          <label className="form-label">Program Name *</label>
          <MDBInputGroup className="mb-0">
            <span className="input-group-text">
              <MDBIcon fas icon="book-open" />
            </span>
            <select
              className="form-select"
              name="program"
              value={enrollmentInfo.program}
              onChange={handleEnrollment}
              required
            >
              <option value="" disabled>Select Program</option>
              <option value="BS">BS</option>
              <option value="ADP">ADP/ADS</option>
              <option value="MS">MS</option>
              <option value="MPhil">MPhil</option>
              <option value="PhD">PhD</option>
            </select>
          </MDBInputGroup>
        </MDBCol>

        <MDBCol md="6">
          <label className="form-label">Department *</label>
          <MDBInputGroup className="mb-0">
            <span className="input-group-text">
              <MDBIcon fas icon="university" />
            </span>
            <select
              className="form-select"
              name="department"
              value={enrollmentInfo.department}
              onChange={handleEnrollment}
              required
            >
              <option value="" disabled>Select Department</option>

              {/* Computer & IT */}
              <option value="CS">Computer Science</option>
              <option value="IT">Information Technology</option>
              <option value="SE">Software Engineering</option>
              <option value="AI">Artificial Intelligence</option>
              <option value="DS">Data Science</option>
              <option value="CyberSec">Cyber Security</option>

              {/* Engineering */}
              <option value="Electrical">Electrical Engineering</option>
              <option value="Mechanical">Mechanical Engineering</option>
              <option value="Civil">Civil Engineering</option>
              <option value="Chemical">Chemical Engineering</option>
              <option value="Biomedical">Biomedical Engineering</option>

              {/* Business & Management */}
              <option value="BBA">Business Administration (BBA)</option>
              <option value="MBA">Master of Business Administration (MBA)</option>
              <option value="Accounting">Accounting & Finance</option>
              <option value="Economics">Economics</option>
              <option value="Commerce">Commerce</option>

              {/* Sciences */}
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="Zoology">Zoology</option>
              <option value="Botany">Botany</option>

              {/* Medical */}
              <option value="BDS">BDS (Dentistry)</option>
              <option value="Pharmacy">Pharmacy</option>
              <option value="Nursing">Nursing</option>
              <option value="Physiotherapy">Physiotherapy</option>

              {/* Arts & Humanities */}
              <option value="English">English Literature</option>
              <option value="Urdu">Urdu</option>
              <option value="History">History</option>
              <option value="Islamic">Islamic Studies</option>
              <option value="PoliticalScience">Political Science</option>
              <option value="Sociology">Sociology</option>
              <option value="Psychology">Psychology</option>

              {/* Education */}
              <option value="BEd">Bachelor of Education (B.Ed)</option>
              <option value="MEd">Master of Education (M.Ed)</option>

            </select>
          </MDBInputGroup>
        </MDBCol>

      </MDBRow>

      <MDBRow className="g-3 mb-4">
        <MDBCol md="6">
          <label className="form-label">Admission Session *</label>
          <MDBInputGroup className="mb-0">
            <span className="input-group-text">
              <MDBIcon fas icon="calendar-alt" />
            </span>
            <select
              className="form-select"
              name="session"
              value={enrollmentInfo.session}
              onChange={handleEnrollment}
              required
            >
              <option value="" disabled>Select Session</option>
              <option value="Fall-2025">Fall 2025</option>
              <option value="Spring-2025">Spring 2025</option>
              <option value="Fall-2026">Fall 2026</option>
            </select>
          </MDBInputGroup>
        </MDBCol>

        <MDBCol md="6">
          <label className="form-label">Shift *</label>
          <MDBInputGroup className="mb-0">
            <span className="input-group-text">
              <MDBIcon fas icon="clock" />
            </span>
            <select
              className="form-select"
              name="shift"
              value={enrollmentInfo.shift}
              onChange={handleEnrollment}
              required
            >
              <option value="" disabled>Select Shift</option>
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
            </select>
          </MDBInputGroup>
        </MDBCol>
      </MDBRow>

      <MDBRow className="g-3 mb-4">
        <MDBCol md="6">
          <label className="form-label">Campus *</label>
          <MDBInputGroup className="mb-0">
            <span className="input-group-text">
              <MDBIcon fas icon="building" />
            </span>
            <select
              className="form-select"
              name="campus"
              value={enrollmentInfo.campus}
              onChange={handleEnrollment}
              required
            >
              <option value="" disabled>Select Campus</option>
              <option value="Main">Main Campus</option>
              <option value="City">City Campus</option>
              <option value="Other">Other</option>
            </select>
          </MDBInputGroup>
        </MDBCol>
      </MDBRow>
      <MDBBtn type='button' onClick={onBack}
      className='mt-1 p-2'>Back</MDBBtn>
      <MDBBtn type='submit'>Submit</MDBBtn>
    </>
    </form>
  )
}

export default Step4