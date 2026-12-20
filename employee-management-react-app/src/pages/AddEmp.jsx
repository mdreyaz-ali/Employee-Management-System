// import React, { useState } from 'react'
// import { Container } from 'react-bootstrap'
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import { Link, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import axiosInstance from '../services/axiosInstance';

// const AddEmp = () => {
//   const[formData , setFormData]=useState({
//     id:"",
//     name:"",
//     department:"",
//     salary:""
//   });

//   let navigate = useNavigate();

//   const handleChange=e=>{
//       setFormData({
//        ...formData, [e.target.name]: e.target.value
//       })
//   };

//   const handleSubmit=async (e)=>{
//     e.preventDefault();
//     // console.log(formData);

//     try{
//         await axiosInstance.post("http://localhost:8080/add-employee",formData);
//         toast.success("Employee addedd successfully");
//         navigate("/");
//     }catch(error)
//     {
//       toast.error("Employee not created : "+ error);
//     }
//   }
//   return (
//     <Container>
//       <h1>Add Employee</h1>
       
//      <form onSubmit={handleSubmit}>
//       <input type="number" readOnly placeholder='employee id'
//       name='id'
//       value={formData.id}
//       onChange={handleChange}
//       />

//       <br /><br />
//       <input type="text" placeholder='employee name'  
//       name='name'
//       value={formData.name}
//       onChange={handleChange}
//       />

//       <br /><br />
//       <input type="text" placeholder='employee department'  
//       name='department'
//       value={formData.department}
//       onChange={handleChange}
//       />

//        <br /><br />
//       <input type="number" placeholder='employee salary'  
//       name='salary'
//       value={formData.salary}
//       onChange={handleChange}
//       />

//       <br /><br />
//       <input type="submit" value="Add Employee"/>
//      </form>
//     <Link to="/">Back to Home Page</Link>
//     </Container>
//   )
// }

// export default AddEmp
     


// new   

import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const AddEmp = () => {

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    username: '',
    department: '',
    salary: ''
});

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosInstance.post('/add-employee', formData);

      toast.success('Employee added successfully!');
      navigate('/');

    } catch (error) {
      console.error(error);
      toast.error('Employee could not be created.');
    }
  };

  return (
    <Container className="add-employee-container">

      <div className="add-employee-heading">
        <div>
          <p className="dashboard-subtitle">EMPLOYEE MANAGEMENT</p>
          <h1>Add New Employee</h1>
          <p>Enter employee information to create a new record.</p>
        </div>

        <Link to="/" className="back-btn">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="add-employee-card">

        <div className="form-card-heading">
          <div className="form-heading-icon">👤</div>
          <div>
            <h3>Employee Information</h3>
            <p>Fill in the details below.</p>
          </div>
        </div>

        <Form onSubmit={handleSubmit}>

          <Row className="g-4">

            <Col md={6}>
              <Form.Group>
                <Form.Label>Employee ID</Form.Label>
                <Form.Control
                  type="text"
                  name="id"
                  value={formData.id}
                  placeholder="Generated automatically"
                  disabled
                />
                <Form.Text>
                  Employee ID is managed by the system.
                </Form.Text>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Employee Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
  <Form.Group>
    <Form.Label>Employee Username *</Form.Label>
    <Form.Control
      type="email"
      name="username"
      value={formData.username}
      onChange={handleChange}
      placeholder="Enter employee login email"
      required
    />
  </Form.Group>
</Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Department *</Form.Label>
                <Form.Control
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g. IT, HR, Finance"
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Monthly Salary (₹) *</Form.Label>
                <Form.Control
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="Enter salary"
                  min="0"
                  required
                />
              </Form.Group>
            </Col>

          </Row>

          <div className="form-divider"></div>

          <div className="form-footer">
            <Button
              variant="light"
              className="cancel-employee-btn"
              as={Link}
              to="/"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="save-employee-btn"
            >
              + Save Employee
            </Button>
          </div>

        </Form>

      </div>

    </Container>
  );
};

export default AddEmp;
