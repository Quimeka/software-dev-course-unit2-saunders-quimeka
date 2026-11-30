package com.onyxreflections.repository;

import com.onyxreflections.model.JournalEntry;
import com.onyxreflections.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface JournalEntryRepository extends JpaRepository<JournalEntry, Integer> {
    List<JournalEntry> findByUser(User user);
    List<JournalEntry> findByEntryDateAndUser(User user, LocalDate entryDate);

}
