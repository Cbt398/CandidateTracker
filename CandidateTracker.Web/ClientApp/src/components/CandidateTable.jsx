import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CandidateTable = ({ candidates, title }) => {
    const [showNotes, setShowNotes] = useState(true);

    return (
        <div>
            <h1>{title}</h1>
            <button onClick={() => setShowNotes(!showNotes)} className="btn btn-success">
                Toggle Notes
            </button>
            <table className="table table-striped table-bordered table-hover mt-3">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        {showNotes && <th>Notes</th>}
                    </tr>
                </thead>
                <tbody>
                    {candidates.map(({ id, firstName, lastName, phoneNumber, email, notes }) => (
                        <tr key={id}>
                            <td>{firstName}</td>
                            <td>{lastName}</td>
                            <td>{phoneNumber}</td>
                            <td>{email}</td>
                            {showNotes && <td>{notes}</td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CandidateTable;