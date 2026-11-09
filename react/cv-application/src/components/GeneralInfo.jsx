export default function GeneralInfo({data, setData}) {
  function handleChange(e) {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value
    });
  }
  
  return (
	<fieldset>
	  <label htmlFor="full_name">Name:</label>
	  <input type="text" name="name" id="full_name" value={data.name} onChange={handleChange}/>
	  <label htmlFor="email">Email:</label>
	  <input type="email" name="email" id="email" value={data.email} onChange={handleChange}/>
	</fieldset>
  )
  
}
