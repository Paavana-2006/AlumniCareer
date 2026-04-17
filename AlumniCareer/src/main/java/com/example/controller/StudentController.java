package com.example.controller;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.model.Student;
import com.example.model.Booking;
import com.example.service.StudentService;
import com.example.service.BookingService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @Autowired
    private BookingService bookingService;

    // 🔹 REGISTER STUDENT
    @PostMapping("/register")
    public Student registerStudent(@RequestBody Student student) {
        return studentService.saveStudent(student);
    }

    // 🔹 GET ALL STUDENTS
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // 🔹 GET STUDENT BY ID
    @GetMapping("/{id}")
    public Student getStudent(@PathVariable int id) {
        return studentService.getStudentById(id);
    }

    // 🔹 DELETE STUDENT
    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable int id) {
        studentService.deleteStudent(id);
    }

    // 🔐 LOGIN API
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> user) {

        Map<String, String> response = new HashMap<>();

        String username = user.get("username");
        String password = user.get("password");

        if ("admin".equals(username) && "1234".equals(password)) {
            response.put("status", "success");
        } else {
            response.put("status", "fail");
        }

        return response;
    }

    // 📅 BOOK SESSION
    @PostMapping("/book")
    public Booking bookSession(@RequestBody Booking booking) {
        return bookingService.saveBooking(booking);
    }

    // 📋 GET ALL BOOKINGS
    @GetMapping("/bookings")
    public List<Booking> getBookings() {
        return bookingService.getAllBookings();
    }
}