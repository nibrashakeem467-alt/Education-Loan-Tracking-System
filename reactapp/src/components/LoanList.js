import React, { useContext } from "react";
import { LoanContext } from "../context/LoanContext";
import { Link } from "react-router-dom";

function LoanList() {
 const { loans } = useContext(LoanContext);

 return (
  <div>
   <h2>Loan List</h2>
    <p>Add New Loan</p>
   {loans.length === 0 ? (
    <p>No loans available</p>
   ) : (
    <ul>
     {loans.map((loan) => (
      <li key={loan.id}>
       <Link to={`/loan/${loan.id}`}>
        {loan.name} - {loan.amount} - {loan.status}
       </Link>
      </li>
     ))}
    </ul>
   )}
  </div>
 );
}

export default LoanList;