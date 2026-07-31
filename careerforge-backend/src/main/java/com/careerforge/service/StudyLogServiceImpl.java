package com.careerforge.service;

import com.careerforge.entity.StudyLog;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.StudyLogRepository;
import com.careerforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudyLogServiceImpl implements StudyLogService {

    private final StudyLogRepository repository;
    private final UserRepository userRepository;

    @Override
    public StudyLog add(StudyLog log, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        log.setId(null);
        log.setUser(user);

        return repository.save(log);
    }

    @Override
    public List<StudyLog> getAll(String email) {
        return repository.findByUser_Email(email);
    }

    @Override
    public StudyLog getById(Long id, String email) {
        return repository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Study Log not found"));
    }

    @Override
    public StudyLog update(Long id, StudyLog log, String email) {

        StudyLog existing = getById(id, email);

        existing.setSubject(log.getSubject());
        existing.setHoursStudied(log.getHoursStudied());
        existing.setStudyDate(log.getStudyDate());

        return repository.save(existing);
    }

    @Override
    public void delete(Long id, String email) {
        StudyLog existing = getById(id, email);
        repository.delete(existing);
    }
}
