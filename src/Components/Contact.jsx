import "./Contact.css";
import { useState } from "react";

function Contact(){

const [form,setForm] = useState({
name:"",
email:"",
message:""
});

const [success,setSuccess] = useState("");

function handleChange(e){
setForm({...form,[e.target.name]:e.target.value});
}

function handleSubmit(e){
e.preventDefault();

if(!form.name || !form.email || !form.message){
alert("Please fill all fields");
return;
}

setSuccess("Message sent successfully!");
setForm({
name:"",
email:"",
message:""
});
}

return(

<section className="contact">

<p className="contact-sub">CONTACT</p>
<h2 className="contact-title">Let's Work Together</h2>

<form className="contact-form" onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Your Name"
value={form.name}
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Your Email"
value={form.email}
onChange={handleChange}
/>

<textarea
name="message"
placeholder="Your Message"
rows="5"
value={form.message}
onChange={handleChange}
/>

<button type="submit">Send Message</button>

{success && <p className="success">{success}</p>}

</form>

</section>

);

}

export default Contact;