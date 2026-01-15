package com.eurshirt.api.repository;

import com.eurshirt.api.model.Shirt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ShirtRepository extends JpaRepository<Shirt, Long> {
    List<Shirt> findByTeamContainingIgnoreCase(String team);

    List<Shirt> findByEra(String era);
}
