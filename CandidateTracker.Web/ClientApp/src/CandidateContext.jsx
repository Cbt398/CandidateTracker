import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

const CandidateContext = createContext();

const CandidateContextComponent = (props) => {
    const [counts, setCounts] = useState({ pending: 0, confirmed: 0, refused: 0 });

    const loadCounts = async () => {
        const { data } = await axios.get('/api/candidate/getcounts');
        setCounts(data);
    };

    useEffect(() => {
        loadCounts();
    }, []);

    const contextObj = {
        counts,
        loadCounts,
    };

    return (
        <CandidateContext.Provider value={contextObj}>
            {props.children}
        </CandidateContext.Provider>
    );
};

const useCandidate = () => {
    return useContext(CandidateContext);
};

export { useCandidate };
export default CandidateContextComponent;