package com.careerforge.repository;

import com.careerforge.entity.StudyLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudyLogRepository extends JpaRepository<StudyLog, Long> {

    List<StudyLog> findByUser_Email(String email);

    Optional<StudyLog> findByIdAndUser_Email(Long id, String email);

}
