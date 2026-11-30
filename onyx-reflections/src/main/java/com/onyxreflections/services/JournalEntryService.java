package com.onyxreflections.services;

import com.onyxreflections.dto.request.JournalEntryRequestDTO;
import com.onyxreflections.dto.request.JournalEntryUpdateRequestDTO;
import com.onyxreflections.dto.response.JournalEntryResponseDTO;

import java.time.LocalDate;
import java.util.List;

public interface JournalEntryService {

    JournalEntryResponseDTO createJournalEntry(JournalEntryRequestDTO journalEntryRequestDTO, String email);

    JournalEntryResponseDTO getJournalEntryByJournalId(Integer journalId, String email);

    List<JournalEntryResponseDTO> getAllJournalEntriesByEmail(String email);

    List<JournalEntryResponseDTO> getJournalEntriesByDate(LocalDate entryDate, String email);

    JournalEntryResponseDTO updateJournalEntry(Integer journalId, JournalEntryUpdateRequestDTO journalEntryUpdateRequestDTO, String email);

    void deleteJournalEntry(Integer journalId, String email);

}
