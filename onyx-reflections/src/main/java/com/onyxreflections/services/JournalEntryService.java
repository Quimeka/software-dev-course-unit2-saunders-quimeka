package com.onyxreflections.services;

import com.onyxreflections.dto.request.JournalEntryRequestDTO;
import com.onyxreflections.dto.request.JournalEntryUpdateRequestDTO;
import com.onyxreflections.dto.response.JournalEntryResponseDTO;

import java.time.LocalDate;
import java.util.List;

public interface JournalEntryService {

    JournalEntryResponseDTO createJournalEntry(JournalEntryRequestDTO journalEntryRequestDTO, Integer userId);

    JournalEntryResponseDTO getJournalEntryById(Integer journalId, Integer userId);

    List<JournalEntryResponseDTO> getJournalEntriesByDate(LocalDate entryDate, Integer userId);

    JournalEntryResponseDTO updateJournalEntry(Integer journalId, JournalEntryUpdateRequestDTO journalEntryUpdateRequestDTO, Integer userId);

    void deleteJournalEntry(Integer journalId, Integer userId);

}
