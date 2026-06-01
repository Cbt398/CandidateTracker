import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Link } from 'react-router-dom';

const PendingList = () => {
    const [pendingCandidates, setPendingCandidates] = useState([]);

    useEffect(() => {
        axios.get('/api/candidate/getbystatus?status=Pending')
            .then(({ data }) => setPendingCandidates(data));
    }, []);

    return (
        <div>
            <h1>Pending List</h1>
            <table className="table table-striped table-bordered table-hover mt-3">
                <thead>
                    <tr>
                        <th></th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {pendingCandidates.map(({ id, firstName, lastName, email, phoneNumber }) => (
                        <tr key={id}>
                            <td><Link to={`/candidate/details/${id}`}>View Details</Link></td>
                            <td>{firstName}</td>
                            <td>{lastName}</td>
                            <td>{email}</td>
                            <td>{phoneNumber}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PendingList;
