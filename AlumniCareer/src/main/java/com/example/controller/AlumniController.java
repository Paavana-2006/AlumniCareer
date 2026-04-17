package com.example.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.model.Alumni;
import com.example.service.AlumniService;

import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/alumni")
public class AlumniController {

    @Autowired
    private AlumniService alumniService;

    // Register Alumni
    @PostMapping("/register")
    public Alumni registerAlumni(@RequestBody Alumni alumni) {
        return alumniService.saveAlumni(alumni);
    }

    // Get All Alumni
    @GetMapping
    public List<Alumni> getAllAlumni() {
        return alumniService.getAllAlumni();
    }

    // Delete Alumni
    @DeleteMapping("/{id}")
    public void deleteAlumni(@PathVariable int id) {
        alumniService.deleteAlumni(id);
    }
}
