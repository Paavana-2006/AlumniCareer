package com.example.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.model.Booking;
import com.example.service.BookingService;

@RestController
@RequestMapping("/booking")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // 📅 Create Booking
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {

        // ✔ FIX: set status properly
        booking.setStatus("Pending");

        return bookingService.saveBooking(booking);
    }

    // 📋 Get All Bookings
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // ❌ Delete Booking
    @DeleteMapping("/{id}")
    public void deleteBooking(@PathVariable int id) {
        bookingService.deleteBooking(id);
    }
}