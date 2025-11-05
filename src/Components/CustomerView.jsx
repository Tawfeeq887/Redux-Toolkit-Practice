import React from "react";

export default function CustomerView({customers}) {
  return (
    <div>
  <h2>customer List</h2>
  <ol>
    {customers.map((cust,index)=><li key={index}>{cust}</li>)}
  </ol>
  
  </div>
  );
}
