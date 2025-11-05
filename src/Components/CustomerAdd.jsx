import React, { useState } from 'react'
import CustomerView from './CustomerView';

export default function CustomerAdd() {
  
  const[input,seInput]=useState();
const [customers,setCustomers]=useState([]);

function addCustomer(){
    if(input){
        setCustomers((previousState)=> [...previousState,input])
        seInput("")
        
    }
}

    return (
    <><div>
<h3>Add new Customer</h3>
<input type='text' value={input} onChange={(e)=>seInput(e.target.value)}/>
<button onClick={addCustomer}>Add</button>

    </div>
    <CustomerView customers={customers}/>
    </>
  )
}
