package com.eurshirt.api.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "shirts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Shirt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String team;

    @Column(name = "era")
    private String era;

    private String size;

    private String price;

    @Column(length = 1000)
    private String description;

    private String imageUrl;

    private String condition;

    private String verificationStatus;

    private Integer communityVotes;
}
