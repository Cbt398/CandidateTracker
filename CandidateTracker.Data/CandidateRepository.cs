using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CandidateTracker.Data
{
    public  class CandidateRepository
    {
        private string _connectionString;

        public CandidateRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public void Add(Candidate candidate)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            context.Add(candidate);
            context.SaveChanges();
        }

        public Candidate GetById(int id)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.FirstOrDefault(c => c.Id == id);
        }

        public void Update(Candidate candidate)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            context.Update(candidate);
            context.SaveChanges();
        }

        public List<Candidate> GetByStatus(Status status)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Where(c => c.Status == status).ToList();
        }

        
    }
}
