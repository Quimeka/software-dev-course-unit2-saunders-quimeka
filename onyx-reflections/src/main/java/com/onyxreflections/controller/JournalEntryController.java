package com.onyxreflections.controller;

import com.onyxreflections.dto.request.JournalEntryRequestDTO;
import com.onyxreflections.dto.request.JournalEntryUpdateRequestDTO;
import com.onyxreflections.dto.response.JournalEntryResponseDTO;
import com.onyxreflections.services.JournalEntryService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/journalEntry")
public class JournalEntryController {

    private final JournalEntryService journalEntryService;

    public JournalEntryController(JournalEntryService journalEntryService) {
        this.journalEntryService = journalEntryService;
    }

    // Get all journal entries for the logged-in user from database
    // GET http://localhost:8080/api/journalEntry
    @GetMapping("")
    public ResponseEntity<?> getAllJournalEntries(Authentication authentication) {
        String email = authentication.getName();
        List<JournalEntryResponseDTO> allEntries = journalEntryService.getAllJournalEntriesByEmail(email);
        return new ResponseEntity<>(allEntries, HttpStatus.OK); // 200
    }

    // Get a specific journal entry using its id
    // GET http://localhost:8080/api/journalEntry/details/3 (for example)
    @GetMapping(value = "/details/{journalId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getJournalEntryById(@PathVariable int journalId, Authentication authentication) {
        String email = authentication.getName();
        JournalEntryResponseDTO entry = journalEntryService.getJournalEntryByJournalId(journalId, email);
        return new ResponseEntity<>(entry, HttpStatus.OK); // 200
    }

    // Get journal entries for a specific date
    // GET http://localhost:8080/api/journalEntry/date/2026-11-29 (for example)
    @GetMapping(value = "/date/{entryDate}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getJournalEntriesByDate(@PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate entryDate, Authentication authentication) {
        String email = authentication.getName();
        List<JournalEntryResponseDTO> entries = journalEntryService.getJournalEntriesByDate(entryDate, email);
        return new ResponseEntity<>(entries, HttpStatus.OK); // 200
    }

    // Save new journal entry to database
    // POST http://localhost:8080/api/journalEntry/add
    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewJournalEntry(@Valid @RequestBody JournalEntryRequestDTO journalEntryData, Authentication authentication) {
        String email = authentication.getName();
        JournalEntryResponseDTO createdEntry = journalEntryService.createJournalEntry(journalEntryData, email);
        return new ResponseEntity<>(createdEntry, HttpStatus.CREATED); // 201
    }

    // Update an existing journal entry in the database
    // PUT http://localhost:8080/api/journalEntry/update/1  (for example)
    @PutMapping(value = "/update/{journalId}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateJournalEntry(@PathVariable int journalId, @Valid @RequestBody JournalEntryUpdateRequestDTO journalEntryData, Authentication authentication) {
        String email = authentication.getName();
        JournalEntryResponseDTO updatedEntry = journalEntryService.updateJournalEntry(journalId, journalEntryData, email);
        return new ResponseEntity<>(updatedEntry, HttpStatus.OK); // 200
    }

    // Delete an existing journal entry from the database
    // DELETE http://localhost:8080/api/journalEntry/delete/1  (for example)
    @DeleteMapping(value = "/delete/{journalId}")
    public ResponseEntity<?> deleteJournalEntry(@PathVariable int journalId, Authentication authentication) {
        String email = authentication.getName();
        journalEntryService.deleteJournalEntry(journalId, email);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT); // 204
    }

}
