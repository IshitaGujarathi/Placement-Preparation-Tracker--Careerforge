package com.careerforge.service;

import com.careerforge.entity.Certification;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.CertificationRepository;
import com.careerforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CertificationServiceImpl implements CertificationService {

    private final CertificationRepository repository;
    private final UserRepository userRepository;

    @Override
    public List<Certification> getAll(String email) {
        return repository.findByUser_Email(email);
    }

    @Override
    public Certification save(Certification certification, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        certification.setId(null);
        certification.setUser(user);

        return repository.save(certification);
    }

    @Override
    public Certification update(Long id, Certification certification, String email) {

        Certification existing = repository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));

        existing.setCertificateName(certification.getCertificateName());
        existing.setOrganization(certification.getOrganization());
        existing.setCompletionDate(certification.getCompletionDate());
        existing.setCertificateUrl(certification.getCertificateUrl());

        return repository.save(existing);
    }

    @Override
    public void delete(Long id, String email) {
        Certification existing = repository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));
        repository.delete(existing);
    }

}
