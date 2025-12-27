//AddLoan.js

import React, { useState, useContext } from "react";
import { LoanContext } from "../context/LoanContext";
import { useHistory } from "react-router-dom";

function AddLoan() {
 const { addLoan } = useContext(LoanContext);
 const history = useHistory();

 const [name, setName] = useState("");
 const [amount, setAmount] = useState("");
 const [status, setStatus] = useState("");
 const [error, setError] = useState("");

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!name || !amount || !status) {
   setError("All fields are required");
   return;
  }

  addLoan({ name, amount, status });
  history.push("/");
 };

 return (
  <div>
   <h2>Add New Loan</h2>

   {error && <p>[Error - You need to specify the message]</p>}

   <form onSubmit={handleSubmit}>
    <input
     placeholder="Loan Name"
     value={name}
     onChange={(e) => setName(e.target.value)}
    />

    <input
     placeholder="Loan Amount"
     value={amount}
     onChange={(e) => setAmount(e.target.value)}
    />

    <select value={status} onChange={(e) => setStatus(e.target.value)}>
     <option value="">Select Status</option>
     <option value="Pending">Pending</option>
    </select>

    <button type="submit">Add Loan</button>
   </form>
  </div>
  
 );
}

export default AddLoan;