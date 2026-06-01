import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useCandidate } from '../CandidateContext';
import { useNavigate } from 'react-router-dom';

const AddCandidateForm = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [notes, setNotes] = useState('');
    const { loadCounts } = useCandidate();
    const navigate = useNavigate();

    const onSubmitClick = async () => {
        await axios.post('/api/candidate/add', { firstName, lastName, email, phoneNumber, notes });
        loadCounts();
        navigate('/');
    };

    return (
        <div className="container" style={{ marginTop: 80 }}>
            <div className="row" style={{ marginTop: 20 }}>
                <div className="col-md-6 offset-md-3">
                    <div className="card card-body bg-light">
                        <h4>Add Candidate</h4>
                        <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} className="form-control" name="firstName" placeholder="First Name" />
                        <br />
                        <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} className="form-control" name="lastName" placeholder="Last Name" />
                        <br />
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control" name="email" placeholder="Email" />
                        <br />
                        <input type="text" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="form-control" name="phoneNumber" placeholder="Phone Number" />
                        <br />
                        <textarea rows={5} value={notes} onChange={e => setNotes(e.target.value)} className="form-control" name="notes" placeholder="Notes"></textarea>
                        <br />
                        <button onClick={onSubmitClick} className="btn btn-primary btn-block">Submit</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddCandidateForm;