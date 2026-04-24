import { useState } from "react";

function ContactForm(){

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    // Error state
    const [errors, setErrors] = useState({});

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({...formData, [name]: value});
    }

    // Validate form
    const validate = () => {
        const newErrors = {};

        if(!formData.name) newErrors.name = "Name is required";
        if(!formData.email){
            newErrors.email = "Email is required";
        } else if(!/\S+@\S+\.\S+/.test(formData.email)){
            newErrors.email = "Email is invalid";
        }
        if(!formData.message) newErrors.message = "Message is required";

        return newErrors;
    }

    // Handle submit
    const handleSubmit = (e) => {
        e.preventDefault();
        const formErrors = validate();
        if(Object.keys(formErrors).length === 0){
            alert(`Form submitted successfully!\n${JSON.stringify(formData, null, 2)}`);
            setFormData({name:"", email:"", message:""});
            setErrors({});
        } else {
            setErrors(formErrors);
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{maxWidth:"400px"}}>
            
            <div style={{marginBottom:"15px"}}>
                <label>Name:</label><br />
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    style={{width:"100%", padding:"8px"}}
                />
                {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
            </div>

            <div style={{marginBottom:"15px"}}>
                <label>Email:</label><br />
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{width:"100%", padding:"8px"}}
                />
                {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
            </div>

            <div style={{marginBottom:"15px"}}>
                <label>Message:</label><br />
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    style={{width:"100%", padding:"8px"}}
                />
                {errors.message && <p style={{color:"red"}}>{errors.message}</p>}
            </div>

            <button type="submit" style={{padding:"10px 20px"}}>
                Submit
            </button>

        </form>
    )
}

export default ContactForm;