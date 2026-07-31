package com.careerforge.repository;

import com.careerforge.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByUser_Email(String email);

    Optional<Project> findByIdAndUser_Email(Long id, String email);

}
