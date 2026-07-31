package com.careerforge.controller;

import com.careerforge.entity.DsaProblem;
import com.careerforge.service.DsaService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dsa")
@RequiredArgsConstructor
public class DsaController {

    private final DsaService service;

    @PostMapping
    public DsaProblem add(@RequestBody DsaProblem problem, Authentication authentication) {
        return service.addProblem(problem, authentication.getName());
    }

    @GetMapping
    public List<DsaProblem> getAll(Authentication authentication) {
        return service.getAllProblems(authentication.getName());
    }

    @GetMapping("/{id}")
    public DsaProblem getById(@PathVariable Long id, Authentication authentication) {
        return service.getById(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public DsaProblem update(@PathVariable Long id,
                             @RequestBody DsaProblem problem,
                             Authentication authentication) {
        return service.updateProblem(id, problem, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id, Authentication authentication) {
        service.deleteProblem(id, authentication.getName());
        return "Problem deleted successfully.";
    }
}
