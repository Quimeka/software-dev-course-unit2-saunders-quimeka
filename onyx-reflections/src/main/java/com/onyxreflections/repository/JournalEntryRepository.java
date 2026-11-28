package com.onyxreflections.repository;

import com.onyxreflections.model.JournalEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface JournalEntryRepository extends JpaRepository<JournalEntry, Integer> {
    List<JournalEntry> findByUserId(Integer userId);
    List<JournalEntry> findByUserIdAndEntryDate(Integer userId, LocalDate entryDate);
}
