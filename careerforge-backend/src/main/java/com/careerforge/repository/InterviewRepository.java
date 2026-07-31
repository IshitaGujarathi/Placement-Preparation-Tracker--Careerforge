package com.careerforge.repository;

import com.careerforge.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByUser_Email(String email);

    Optional<Interview> findByIdAndUser_Email(Long id, String email);

}
