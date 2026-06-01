import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CandidateTable from '../components/CandidateTable';

const Confirmed = () => {
    const [confirmedCandidates, setConfirmedCandidates] = useState([]);

    useEffect(() => {
        axios.get('/api/candidate/getbystatus?status=confirmed')
            .then(({ data }) => setConfirmedCandidates(data));
    }, []);

    return <CandidateTable candidates={confirmedCandidates} title="Confirmed" />;
};

export default Confirmed;