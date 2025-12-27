//app.js

import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import LoanList from "./components/LoanList";
import AddLoan from "./components/AddLoan";
import LoanDetails from "./components/LoanDetails";
import Navbar from "./components/Navbar";
import { LoanProvider } from "./context/LoanContext";

function App() {
 return (
  <LoanProvider>
   <BrowserRouter>
    <Navbar />
    <Switch>
     <Route exact path="/" component={LoanList} />
     <Route path="/add" component={AddLoan} />
     <Route path="/loan/:id" component={LoanDetails} />
    </Switch>
   </BrowserRouter>
  </LoanProvider>
 );
}

export default App;