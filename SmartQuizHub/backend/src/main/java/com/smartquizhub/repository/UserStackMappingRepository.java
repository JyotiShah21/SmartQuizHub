package com.smartquizhub.repository;

import com.smartquizhub.model.UserStackMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface UserStackMappingRepository extends JpaRepository<UserStackMapping, Long> {
    List<UserStackMapping> findByEnterpriseId(String enterpriseId);
    List<UserStackMapping> findByStackId(Long stackId);
}
