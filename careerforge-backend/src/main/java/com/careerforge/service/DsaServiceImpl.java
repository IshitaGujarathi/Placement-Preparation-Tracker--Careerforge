package com.careerforge.service;

import com.careerforge.entity.DsaProblem;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.DsaProblemRepository;
import com.careerforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DsaServiceImpl implements DsaService {

    private final DsaProblemRepository repository;
    private final UserRepository userRepository;

    @Override
    public DsaProblem addProblem(DsaProblem problem, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        problem.setId(null);
        problem.setUser(user);

        return repository.save(problem);
    }

    @Override
    public List<DsaProblem> getAllProblems(String email) {
        return repository.findByUser_Email(email);
    }

    @Override
    public DsaProblem getById(Long id, String email) {
        return repository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found"));
    }

    @Override
    public DsaProblem updateProblem(Long id, DsaProblem problem, String email) {
        DsaProblem existing = getById(id, email);
        existing.setTitle(problem.getTitle());
        existing.setPlatform(problem.getPlatform());
        existing.setDifficulty(problem.getDifficulty());
        existing.setStatus(problem.getStatus());
        return repository.save(existing);
    }

    @Override
    public void deleteProblem(Long id, String email) {
        DsaProblem existing = getById(id, email);
        repository.delete(existing);
    }
}
