package com.smartquizhub.repository;

import com.smartquizhub.model.TechnologyStack;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TechnologyStackRepository extends JpaRepository<TechnologyStack, Long> {
}
