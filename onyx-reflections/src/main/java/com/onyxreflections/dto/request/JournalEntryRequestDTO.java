package com.onyxreflections.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class JournalEntryRequestDTO {

    @NotBlank(message = "Journal entry is required.")
    @Size(min = 1, message = "Journal entry should not be blank")
    private String entryText;

    @NotBlank(message = "Mood is required.")
    private String mood;

    @NotBlank(message = "Depth is required.")
    private String depth;

    @NotNull
    private LocalDate entryDate;

    public JournalEntryRequestDTO() {
    }

    public JournalEntryRequestDTO( String entryText, String mood, String depth, LocalDate entryDate) {
        this.entryText = entryText;
        this.mood = mood;
        this.depth = depth;
        this.entryDate = entryDate;
    }

    public String getEntryText() {
        return entryText;
    }

    public void setEntryText(String entryText) {
        this.entryText = entryText;
    }

    public String getMood() {
        return mood;
    }

    public void setMood(String mood) {
        this.mood = mood;
    }

    public String getDepth() {
        return depth;
    }

    public void setDepth(String depth) {
        this.depth = depth;
    }

    public LocalDate getEntryDate() {
        return entryDate;
    }

    public void setEntryDate(LocalDate entryDate) {
        this.entryDate = entryDate;
    }
}
