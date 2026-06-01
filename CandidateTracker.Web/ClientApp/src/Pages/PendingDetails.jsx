import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useCandidate } from '../CandidateContext';

const PendingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { loadCounts } = useCandidate();
    const [candidate, setCandidate] = useState('');

    useEffect(() => {
        axios.get(`/api/candidate/getbyid?id=${id}`)
            .then(({ data }) => setCandidate(data));
    }, []);

    const onConfirmClick = async () => {
        await axios.post('/api/candidate/update', { ...candidate, status: 'Confirmed' });
        loadCounts();
        navigate('/pending');
    };

    const onRefuseClick = async () => {
        await axios.post('/api/candidate/update', { ...candidate, status: 'Declined' });
        loadCounts();
        navigate('/pending');
    };

    if (!candidate) return <p>Loading...</p>;

    return (
        <div className="container" style={{ marginTop: 80 }}>
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <div className="card card-body bg-light">
                        <h4>Name: {candidate.firstName} {candidate.lastName}</h4>
                        <h4>Email: {candidate.email}</h4>
                        <h4>Phone: {candidate.phoneNumber}</h4>
                        <h4>Status: {candidate.status}</h4>
                        <h4>Notes:</h4>
                        <p>{candidate.notes}</p>
                        <div>
                            <button onClick={onConfirmClick} className="btn btn-primary">Confirm</button>
                            {' '}
                            <button onClick={onRefuseClick} className="btn btn-danger">Declined</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PendingDetails;