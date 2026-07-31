package com.careerforge.service;

import com.careerforge.entity.DsaProblem;

import java.util.List;

public interface DsaService {
    DsaProblem addProblem(DsaProblem problem, String email);
    List<DsaProblem> getAllProblems(String email);
    DsaProblem getById(Long id, String email);
    DsaProblem updateProblem(Long id, DsaProblem problem, String email);
    void deleteProblem(Long id, String email);
}
