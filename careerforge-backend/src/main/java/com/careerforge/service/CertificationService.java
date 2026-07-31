package com.careerforge.service;

import com.careerforge.entity.Certification;

import java.util.List;

public interface CertificationService {

    List<Certification> getAll(String email);

    Certification save(Certification certification, String email);

    Certification update(Long id, Certification certification, String email);

    void delete(Long id, String email);

}
