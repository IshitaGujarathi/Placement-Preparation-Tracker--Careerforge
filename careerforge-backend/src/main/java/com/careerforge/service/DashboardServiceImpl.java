package com.careerforge.service;

import com.careerforge.repository.CertificationRepository;
import com.careerforge.repository.DsaProblemRepository;
import com.careerforge.repository.InterviewRepository;
import com.careerforge.repository.ProjectRepository;
import com.careerforge.repository.StudyLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final DsaProblemRepository dsaRepo;
    private final ProjectRepository projectRepo;
    private final StudyLogRepository studyLogRepo;
    private final InterviewRepository interviewRepo;
    private final CertificationRepository certificationRepo;

    @Override
    public Map<String, Object> getDashboardData(String email) {

        Map<String, Object> data = new HashMap<>();

        data.put("totalDsa", dsaRepo.findByUser_Email(email).size());
        data.put("totalProjects", projectRepo.findByUser_Email(email).size());
        data.put("totalStudyLogs", studyLogRepo.findByUser_Email(email).size());
        data.put("totalInterviews", interviewRepo.findByUser_Email(email).size());
        data.put("totalCertifications", certificationRepo.findByUser_Email(email).size());

        return data;
    }
}
