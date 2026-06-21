package com.backend.repository;

import com.backend.entity.PaymentProof;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PaymentProofRepository extends JpaRepository<PaymentProof, Long> {
    Optional<PaymentProof> findByOrderId(Long orderId);
    boolean existsByUtr(String utr);
    boolean existsByFileHash(String fileHash);
}