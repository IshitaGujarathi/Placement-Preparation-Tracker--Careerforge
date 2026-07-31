package com.careerforge.service;

import com.careerforge.entity.Interview;
import java.util.List;

public interface InterviewService {
    Interview add(Interview interview, String email);
    List<Interview> getAll(String email);
    Interview getById(Long id, String email);
    Interview update(Long id, Interview interview, String email);
    void delete(Long id, String email);
}
