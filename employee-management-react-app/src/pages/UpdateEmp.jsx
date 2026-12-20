import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const UpdateEmp = () => {
  const[id , setId] = useState("");
  const[name , setName] = useState("");
  const[department , setDepartment] = useState("");
  const[salary, setSalary] = useState("");

  let navigate = useNavigate();

  const {eid} = useParams();

  useEffect(()=>{
    axiosInstance.get(`http://localhost:8080/single-emp/${eid}`)
    .then(res=>{
      // console.log(res);
      setId(res.data.id);
      setName(res.data.name);
      setDepartment(res.data.department);
      setSalary(res.data.salary);
    }
    )
    .catch(err=>console.log(err)
    )
  },[]);

  const empData = {
    id,
    name,
    department,
    salary
  }

  let handleSubmit = async e=>{
    e.preventDefault();

    try {
      await axiosInstance.put("http://localhost:8080/update-employee" , empData);
      toast.success("updated");
      navigate("/");
    } catch (error) {
      toast.error(error);
    }
  }

  return (
     <Container>
      <h1>Update Employee</h1>
       
     <form onSubmit={handleSubmit}>
      <input type="number" readOnly placeholder='employee id'
      name='id'
      value={id}
      onChange={e=>setId(e.target.value)}
      />

      <br /><br />
      <input type="text" placeholder='employee name'  
      name='name'
      value={name}
      onChange={e=>setName(e.target.value)}
      />

      <br /><br />
      <input type="text" placeholder='employee department'  
      name='department'
      value={department}
      onChange={e=>setDepartment(e.target.value)}
      />

       <br /><br />
      <input type="number" placeholder='employee salary'  
      name='salary'
      value={salary}
      onChange={e=>setSalary(e.target.value)}
      />

      <br /><br />
      <input type="submit" value="Update Employee"/>
     </form>
    <Link to="/">Back to Home Page</Link>
    </Container>
  )
}

export default UpdateEmp
