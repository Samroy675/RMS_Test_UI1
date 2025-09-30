import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { JobRequirement } from "../../data";
import Navbar from "../../components/Navbar";
import JobForm from "../../components/ManagerComponents/JobForm";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../../contexts/JobContext";

const CreateJob: React.FC = () => {
  const { user } = useAuth();
  const { addJob, jobs } = useJobs();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    job_title: "",
    job_description: "",
    years_experience: "",
    required_skills: "",
    number_of_openings: "1",
    number_of_rounds: "3",
  });

  const handleSubmit = async () => {
    const now = new Date().toISOString();

    const newRequirement: Partial<JobRequirement> = {
      requirementId: 0,
      managerId: user!.UserId,
      jobTitle: formData.job_title,
      jobDescription: formData.job_description,
      yearsExperience: Number(formData.years_experience),
      requiredSkills: formData.required_skills,
      numberOfOpenings: Number(formData.number_of_openings),
      numberOfRounds: Number(formData.number_of_rounds),
      status: "Pending",
      createdAt: now,
      updatedAt: now,
    };

    const result = await addJob(newRequirement);
    if (result) {
      navigate("/manager");
    } else {
      alert("Failed to create job. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-fluid py-4">
        <JobForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          editingJob={null}
          userId={user!.UserId}
          onCancel={() => navigate("/manager")}
          jobRequirements={jobs}
        />
      </div>
    </>
  );
};

export default CreateJob;