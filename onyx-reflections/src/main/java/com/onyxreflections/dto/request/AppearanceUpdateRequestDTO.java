package com.onyxreflections.dto.request;

import jakarta.validation.constraints.NotBlank;

public class AppearanceUpdateRequestDTO {

    @NotBlank(message = "Theme is required")
    private String theme;

    @NotBlank(message = "Font is required")
    private String font;

    public AppearanceUpdateRequestDTO() {
    }

    public AppearanceUpdateRequestDTO(String theme, String font) {
        this.theme = theme;
        this.font = font;
    }

    public String getTheme() {
        return theme;
    }

    public void setTheme(String theme) {
        this.theme = theme;
    }

    public String getFont() {
        return font;
    }

    public void setFont(String font) {
        this.font = font;
    }
}
