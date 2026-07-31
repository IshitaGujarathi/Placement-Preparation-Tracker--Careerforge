package com.careerforge.repository;

import com.careerforge.entity.DsaProblem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DsaProblemRepository extends JpaRepository<DsaProblem, Long> {

    List<DsaProblem> findByUser_Email(String email);

    Optional<DsaProblem> findByIdAndUser_Email(Long id, String email);

}
