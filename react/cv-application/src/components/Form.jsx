import Education from "./Education.jsx";
import GeneralInfo from "./GeneralInfo.jsx";
import { useState } from "react";


export default function Form() {
  const [info, setInfo] = useState({
	name: "",
	email: "",
  });
  
  const [education, setEducation] = useState({
	school: "",
	field: "",
	graduationDate: "",
  });
  
  const [isSent, setIsSent] = useState(false);
  
    if (isSent) {
      return (
		<>
		  <h1>General Info</h1>
		  <p>Name: {info.name}</p>
		  <p>Email: {info.email}</p>
		  
		  <h1>Education</h1>
		  <p>School: {education.school}</p>
		  <p>Field: {education.field}</p>
		  <p>Graduation date: {education.graduationDate}</p>
		</>
        );
    }

    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            setIsSent(true);
        }}>
          <GeneralInfo data={info} setData={setInfo} />
          <Education data={education} setData={setEducation} />
          <button type="submit">Submit</button>
        </form>
    );
}
