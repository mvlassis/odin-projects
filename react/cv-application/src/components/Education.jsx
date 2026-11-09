export default function Education({data, setData}) {
  function handleChange(e) {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value
    });
  }
  
  return (
	<fieldset>
	  <label htmlFor="school">School:</label>
	  <input type="text" name="school" id="school" value={data.school} onChange={handleChange}/>
	  
	  <label htmlFor="field">Field:</label>
	  <input type="text" name="field" id="field" value={data.field} onChange={handleChange}/>
	  
	  <label htmlFor="graduation_date">Graduation date:</label>
	  <input type="date" name="graduationDate" id="graduation_date" value={data.graduationDate} onChange={handleChange} />
	</fieldset>
  )
  
}
