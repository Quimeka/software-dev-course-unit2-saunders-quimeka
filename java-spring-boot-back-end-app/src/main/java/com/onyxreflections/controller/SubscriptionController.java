package com.onyxreflections.controller;


import com.onyxreflections.dto.response.SubscriptionResponseDTO;
import com.onyxreflections.services.SubscriptionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/subscription")
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    public SubscriptionController(SubscriptionService subscriptionService) {
        this.subscriptionService = subscriptionService;
    }

    //Get Subscription for the logged-in user from database
    // GET http://localhost:8080/api/subscription
    @GetMapping("")
    public ResponseEntity<?> getSubscription(Authentication authentication) {
        String email = authentication.getName();
        SubscriptionResponseDTO subscription = subscriptionService.getSubscriptionByEmail(email);
        return new ResponseEntity<>(subscription, HttpStatus.OK); // 200

    }

    // Update Subscription for the logged-in user in database
    // PUT http://localhost:8080/api/subscription/update
    @PutMapping(value = "/update", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateSubscription(Authentication authentication) {
        String email = authentication.getName();
        SubscriptionResponseDTO updatedSubscription = subscriptionService.updateSubscription(email);
        return new ResponseEntity<>(updatedSubscription, HttpStatus.OK); // 200
    }

    // Cancel Subscription for the logged-in user in database
    // PUT http://localhost:8080/api/subscription/cancel
    @PutMapping(value = "/cancel", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> cancelSubscription(Authentication authentication) {
        String email = authentication.getName();
        SubscriptionResponseDTO canceledSubscription = subscriptionService.cancelSubscription(email);
        return new ResponseEntity<>(canceledSubscription, HttpStatus.OK); // 200
    }
}
