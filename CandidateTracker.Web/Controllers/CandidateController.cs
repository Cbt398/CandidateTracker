using CandidateTracker.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CandidateTracker.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CandidateController : ControllerBase
    {
        private string _connectionString;

        public CandidateController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [HttpPost("add")]
        public void AddCandidate(Candidate candidate)
        {
            var repo = new CandidateRepository(_connectionString);
            repo.Add(candidate);
        }

        [HttpGet("getbyid")]
        public Candidate GetCandidateById(int id)
        {
            var repo = new CandidateRepository(_connectionString);
            return repo.GetById(id);

        }


        [HttpPost("update")]
        public void UpdateCandidate(Candidate candidate)
        {
            var repo = new CandidateRepository(_connectionString);
            repo.Update(candidate);
        }


        [HttpGet("getByStatus")]
        public List<Candidate> GetCandidatesByStatus(Status status)
        {
            var repo = new CandidateRepository(_connectionString);
            return repo.GetByStatus(status);
        }

        [HttpGet("getcounts")]
        public object GetCounts()
        {
            var repo = new CandidateRepository(_connectionString);
            return new
            {
                pending = repo.GetByStatus(Status.pending).Count,
                confirmed = repo.GetByStatus(Status.confirmed).Count,
                refused = repo.GetByStatus(Status.declined).Count
            };
        }
    }
}
