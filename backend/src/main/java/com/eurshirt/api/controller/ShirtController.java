package com.eurshirt.api.controller;

import com.eurshirt.api.model.Shirt;
import com.eurshirt.api.repository.ShirtRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shirts")
@CrossOrigin(origins = "*") // For MVP prototyping
public class ShirtController {

    @Autowired
    private ShirtRepository shirtRepository;

    @GetMapping
    public List<Shirt> getAllShirts() {
        return shirtRepository.findAll();
    }

    @GetMapping("/{id}")
    public Shirt getShirtById(@PathVariable Long id) {
        return shirtRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Shirt createShirt(@RequestBody Shirt shirt) {
        return shirtRepository.save(shirt);
    }
}
