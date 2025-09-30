
import { useContext } from "react";
import { Users, Clock } from "lucide-react";
import { JobContext } from "../../contexts/JobContext";

export default function Approvals() {
  const jobContext = useContext(JobContext);

  if (!jobContext) {
    return <div className="mt-10 text-center text-danger">Job context not available.</div>;
  }

  const { jobs, approveJob } = jobContext;


  return (
  <div className="mt-10">
    <div className="row justify-content-center">
      <div className="col-lg-10">
        {jobs.map((job) => (
          <div key={job.requirementId} className="card mb-4 shadow-sm border-0">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h3 className="card-title h4 mb-0">{job.jobTitle}</h3>
                <span
                  className={`badge fs-6 ${
                    job.status === "Approved"
                      ? "bg-success text-white"
                      : "bg-light text-primary"
                  }`}
                >
                  {job.status}
                </span>
              </div>

              <div className="row text-muted mb-3">
                <div className="col-auto d-flex align-items-center gap-1">
                  <Clock size={16} />
                  {job.yearsExperience} years
                </div>
                <div className="col-auto d-flex align-items-center gap-1">
                  <Users size={16} />
                  {job.numberOfOpenings} openings
                </div>
              </div>

              <p className="card-text text-muted mb-4">{job.jobDescription}</p>

              <div className="mb-4">
                <h6 className="text-muted mb-2">
                  <span className="text-warning">🔧</span> Required Skills
                </h6>
                <div className="d-flex flex-wrap gap-2">
                  {job.requiredSkills.split(",").map((skill, index) => (
                    <span key={index} className="badge bg-light text-dark border">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <div className="text-muted d-flex align-items-center gap-1">
                  <span className="text-danger">🎯</span> {job.numberOfRounds} interview rounds
                </div>

                <button
                  className="btn btn-dark btn-lg px-4"
                  onClick={() => approveJob(job.requirementId)}
                  disabled={job.status === "Approved"}
                >
                  {job.status === "Approved" ? "Approved" : "Approve →"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
}
