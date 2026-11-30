package com.onyxreflections.services;

import com.onyxreflections.dto.request.JournalEntryRequestDTO;
import com.onyxreflections.dto.request.JournalEntryUpdateRequestDTO;
import com.onyxreflections.dto.response.JournalEntryResponseDTO;
import com.onyxreflections.exceptions.JournalEntryNotFoundException;
import com.onyxreflections.exceptions.UsernameNotFoundException;
import com.onyxreflections.model.JournalEntry;
import com.onyxreflections.model.User;
import com.onyxreflections.repository.JournalEntryRepository;
import com.onyxreflections.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class JournalEntryImpl implements JournalEntryService {

    private final ModelMapper modelMapper;
    private final UserRepository userRepository;
    private final JournalEntryRepository journalEntryRepository;

    public JournalEntryImpl(ModelMapper modelMapper, UserRepository userRepository, JournalEntryRepository journalEntryRepository) {
        this.modelMapper = modelMapper;
        this.userRepository = userRepository;
        this.journalEntryRepository = journalEntryRepository;
    }

    @Override
    public JournalEntryResponseDTO createJournalEntry(JournalEntryRequestDTO journalEntryRequestDTO, String email) {
        User user = validateUserExists(email);
        JournalEntry journalEntry = modelMapper.map(journalEntryRequestDTO, JournalEntry.class);
        journalEntry.setUser(user);
        journalEntry = journalEntryRepository.save(journalEntry);
        return modelMapper.map(journalEntry, JournalEntryResponseDTO.class);
    }

    @Override
    public JournalEntryResponseDTO getJournalEntryByJournalId(Integer journalId, String email) {
        User user = validateUserExists(email);
        JournalEntry journalEntry = validateJournalEntryExists(journalId, user);
        return modelMapper.map(journalEntry, JournalEntryResponseDTO.class);
    }

    @Override
    public List<JournalEntryResponseDTO> getJournalEntriesByDate(LocalDate entryDate, String email) {
        User user = validateUserExists(email);
        List<JournalEntry> journalEntries = journalEntryRepository.findByEntryDateAndUser(user, entryDate);
        return journalEntries.stream().map(journalEntry -> modelMapper.map(journalEntry, JournalEntryResponseDTO.class)).toList();
    }

    @Override
    public List<JournalEntryResponseDTO> getAllJournalEntriesByEmail(String email) {
        User user = validateUserExists(email);
        List<JournalEntry> journalEntries = journalEntryRepository.findByUser(user);
        return journalEntries.stream().map(journalEntry -> modelMapper.map(journalEntry, JournalEntryResponseDTO.class)).toList();
    }

    @Override
    public JournalEntryResponseDTO updateJournalEntry(Integer journalId, JournalEntryUpdateRequestDTO journalEntryUpdateRequestDTO, String email) {
        User user = validateUserExists(email);
        JournalEntry journalEntry = validateJournalEntryExists(journalId, user);
        journalEntry.setEntryText(journalEntryUpdateRequestDTO.getEntryText());
        journalEntry = journalEntryRepository.save(journalEntry);
        return modelMapper.map(journalEntry, JournalEntryResponseDTO.class);
    }

    @Override
    public void deleteJournalEntry(Integer journalId, String email) {
        User user = validateUserExists(email);
        JournalEntry journalEntry = validateJournalEntryExists(journalId, user);
        journalEntryRepository.delete(journalEntry);
    }

    //Validate that the user exists
    private User validateUserExists(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found for email: " + email));
    }

    //validate that the journal entry exists and belongs to the user
    private JournalEntry validateJournalEntryExists(Integer journalId, User user) {
        JournalEntry journalEntry = journalEntryRepository.findById(journalId).orElseThrow(() -> new JournalEntryNotFoundException("Journal entry not found for Journal id: " + journalId));
        if (!journalEntry.getUser().getId().equals(user.getId())) {
            throw new JournalEntryNotFoundException("Journal entry not found for Journal id: " + journalId + " and User email: " + user.getEmail());
        }
        return journalEntry;
    }


}
