import React, { useState } from "react";

export default function AddAdmin() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Admin Created Successfully");
  };

  return (
    <div className="container p-4">
      <h3>Add New Admin</h3>
      <form className="row" onSubmit={handleSubmit}>
        
        <div className="col-md-6 mb-3">
          <label>Name</label>
          <input className="form-control" name="name" onChange={handleChange} required />
        </div>

        <div className="col-md-6 mb-3">
          <label>Email</label>
          <input type="email" className="form-control" name="email" onChange={handleChange} required />
        </div>

        <div className="col-md-6 mb-3">
          <label>Phone</label>
          <input className="form-control" name="phone" onChange={handleChange} required />
        </div>

        <div className="col-md-6 mb-3">
          <label>Password</label>
          <input type="password" className="form-control" name="password" onChange={handleChange} required />
        </div>

        <div className="col-12">
          <button className="btn btn-primary">Create Admin</button>
        </div>
      </form>
    </div>
  );
}
