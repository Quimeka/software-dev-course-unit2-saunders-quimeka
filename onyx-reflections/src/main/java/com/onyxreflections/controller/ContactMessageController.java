package com.onyxreflections.controller;

import com.onyxreflections.dto.request.ContactMessageRequestDTO;
import com.onyxreflections.dto.response.ContactMessageResponseDTO;
import com.onyxreflections.services.ContactMessageService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contactMessage")
public class ContactMessageController {

    private final ContactMessageService contactMessageService;

    public ContactMessageController(ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }

    // Save a new contact message to database
    // POST http://localhost:8080/api/contactMessage/add
    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewContactMessage(@Valid @RequestBody ContactMessageRequestDTO contactMessageData, Authentication authentication) {
        String email = authentication.getName();
        ContactMessageResponseDTO createdEntry = contactMessageService.createContactMessage(contactMessageData, email);
        return new ResponseEntity<>(createdEntry, HttpStatus.CREATED); // 201
    }
}
