package com.swaraj.internship.controller;

import com.swaraj.internship.model.Internship;
import com.swaraj.internship.service.InternshipService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/internships")
public class InternshipController {

    @Autowired
    private InternshipService internshipService;

    @GetMapping("/recommend/{specialization}")
    public List<Internship> getRecommendedInternships(@PathVariable String specialization) {
        return internshipService.getRecommendations(specialization);
    }
}


package com.swaraj.internship.model;

import jakarta.persistence.*;

@Entity
@Table(name = "internships")
public class Internship {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String company;
    private String specialization;
    private String location;

    // Getters and Setters
}


package com.swaraj.internship.repository;

import com.swaraj.internship.model.Internship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InternshipRepository extends JpaRepository<Internship, Long> {
    List<Internship> findBySpecialization(String specialization);
}



package com.swaraj.internship.service;

import com.swaraj.internship.model.Internship;
import com.swaraj.internship.repository.InternshipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InternshipService {

    @Autowired
    private InternshipRepository internshipRepository;

    public List<Internship> getRecommendations(String specialization) {
        return internshipRepository.findBySpecialization(specialization);
    }
}

spring.datasource.url=jdbc:mysql://localhost:3306/swaraj
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true


import org.springframework.web.client.RestTemplate;

public List<Internship> getRecommendations(String specialization) {
    String url = "http://127.0.0.1:5000/recommend?specialization=" + specialization;
    Internship[] recommendations = new RestTemplate().getForObject(url, Internship[].class);
    return Arrays.asList(recommendations);
}

