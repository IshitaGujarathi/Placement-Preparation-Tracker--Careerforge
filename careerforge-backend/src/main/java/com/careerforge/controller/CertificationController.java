package com.careerforge.controller;

import com.careerforge.entity.Certification;
import com.careerforge.service.CertificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/certifications")
@RequiredArgsConstructor
public class CertificationController {

    private final CertificationService service;

    @GetMapping
    public List<Certification> getAll(Authentication authentication) {
        return service.getAll(authentication.getName());
    }

    @PostMapping
    public Certification create(@RequestBody Certification certification, Authentication authentication) {
        return service.save(certification, authentication.getName());
    }

    @PutMapping("/{id}")
    public Certification update(@PathVariable Long id,
                                @RequestBody Certification certification,
                                Authentication authentication) {
        return service.update(id, certification, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id, Authentication authentication) {
        service.delete(id, authentication.getName());
    }

}
