package com.onyxreflections.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class JournalEntryUpdateRequestDTO {

    @NotBlank(message = "Journal entry is required.")
    @Size(min = 1, message = "Journal entry should not be blank")
    private String entryText;

    public JournalEntryUpdateRequestDTO() {
    }

    public JournalEntryUpdateRequestDTO(String entryText) {
        this.entryText = entryText;
    }

    public String getEntryText() {
        return entryText;
    }

    public void setEntryText(String entryText) {
        this.entryText = entryText;
    }

}