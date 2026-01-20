import React from "react";
import { useState} from "react"
import { useNavigate } from "react-router-dom";
function Register(){

    const navigate = useNavigate();
    
    const[formData, setFormData]=useState({
        name:"", gender:"",address:"",mobile:"",city:"",state:"",dob:"",agree:false,
    
      });

   
       
    const handleChange =(e) => {

      const{name, value, type, checked}=e.target;
      setFormData({...formData, [name]: type === "checkbox" ? checked : value,})
      }

     
    
    const handleSubmit = (e)=>{
        e.preventDefault();

        const regName = /^[A-Za-z -.]{3,25}$/;
         if(!regName.test(formData.name)){
          alert("please enter the valid name atleast 3 characters");
          return;
        }

         const regMobile=/^[6-9]\d{9}$/;
          if(!regMobile.test(formData.mobile)){
          alert("please enter vaild mobile number");
          return;
        }

        const addressRegex = /^[A-Za-z0-9 ,.-]{15,100}$/;

        if (!addressRegex.test(formData.address)) {
          alert("Please enter address 15–100 characters.");
          return;
        }

    
         if(!formData.agree){
          alert("please confirm that entered data is correct");
          return;
        }
       navigate("/result",{state:formData})
      }
                
      
    return(
    <>
<h2>Registration Page</h2>

    <form className="page" onSubmit={handleSubmit}>
     <div>
       <label>Name:</label><br/>
      <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </div>
       <div>
        <label>Gender:</label><br/>
      <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
      <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
      <input type="radio" name="gender" value="Others" onChange={handleChange} /> Others
       </div>
      <div>
        <label>Address:</label><br/>
      <textarea  name="address" value={formData.address} onChange={handleChange} minLength="15" maxLength="100"required />
      </div>
      <div>
         <label>Phone Number:</label><br/>
        <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} />
      </div>
      <div>
        <label>City:</label><br/>
      <select  name="city" value={formData.city} onChange={handleChange} required>
        <option value="">Select city</option>
        <option value="Banglore">Banglore</option>
        <option value="Chennai">Chennai</option>
        <option value="Hyderabad">Hyderabad</option>
      </select>
      </div>
      <div>
        <label>State:</label><br/>
      <select  name="state" value={formData.state} onChange={handleChange} required>
        <option value="">Select state</option>
        <option value="Karnataka">Karnataka</option>
        <option value="Tamil Nadu">Tamil Nadu</option>
        <option value="Telangana">Telangana</option>
      </select>
      </div>
      <div>
        <label>Date of Birth:</label><br/>
        <input type="date"  name="dob" value={formData.dob} onChange={handleChange} />
      </div>
      
      <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange}  />
      <label>I confirm that entered data is correct</label>
      <br/>
       <button type="submit">Submit</button>
    </form>
    </>
)}

export default Register