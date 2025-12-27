//LoanDetails.js

import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { LoanContext } from "../context/LoanContext";

function LoanDetails() {
 const { id } = useParams();
 const { loans } = useContext(LoanContext);

 const loan = loans[id];

 if (!loan) return <p>Loan not found</p>;

 return (
  <div>
   <h2>Loan Details</h2>
   <p>{loan.name}</p>
   <p>{loan.amount}</p>
   <p>{loan.status}</p>
  </div>
 );
}

export default LoanDetails;