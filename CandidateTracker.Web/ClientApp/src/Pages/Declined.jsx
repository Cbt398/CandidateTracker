import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CandidateTable from '../components/CandidateTable';

const DeclinedList = () => {
    const [declinedCandidates, setDeclinedCandidates] = useState([]);

    useEffect(() => {
        axios.get('/api/candidate/getbystatus?status=declined')
            .then(({ data }) => setDeclinedCandidates(data));
    }, []);

    return <CandidateTable candidates={declinedCandidates} title="Declined" />;
};

export default DeclinedList;