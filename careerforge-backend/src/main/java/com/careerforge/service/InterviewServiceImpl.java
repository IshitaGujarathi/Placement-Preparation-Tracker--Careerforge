package com.careerforge.service;

import com.careerforge.entity.Interview;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.InterviewRepository;
import com.careerforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository repository;
    private final UserRepository userRepository;

    @Override
    public Interview add(Interview interview, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        interview.setId(null);
        interview.setUser(user);

        return repository.save(interview);
    }

    @Override
    public List<Interview> getAll(String email) {
        return repository.findByUser_Email(email);
    }

    @Override
    public Interview getById(Long id, String email) {
        return repository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Interview not found"));
    }

    @Override
    public Interview update(Long id, Interview interview, String email) {

        Interview existing = getById(id, email);

        existing.setCompany(interview.getCompany());
        existing.setRole(interview.getRole());
        existing.setInterviewDate(interview.getInterviewDate());
        existing.setResult(interview.getResult());

        return repository.save(existing);
    }

    @Override
    public void delete(Long id, String email) {
        Interview existing = getById(id, email);
        repository.delete(existing);
    }
}
