package com.careerforge.repository;

import com.careerforge.entity.Certification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CertificationRepository extends JpaRepository<Certification, Long> {

    List<Certification> findByUser_Email(String email);

    Optional<Certification> findByIdAndUser_Email(Long id, String email);

}
