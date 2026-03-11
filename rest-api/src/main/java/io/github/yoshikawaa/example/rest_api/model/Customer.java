package io.github.yoshikawaa.example.rest_api.model;

import java.time.LocalDate;

import org.jspecify.annotations.Nullable;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@Table("customer")
public class Customer extends AbstractPersistableEntity<String> {
    @Id
    @NotBlank
    private String email;
    @NotBlank
    private String password;
    @NotBlank
    private String name;
    @NotNull
    private LocalDate registrationDate;
    @NotNull
    private LocalDate birthDate;
    @NotBlank
    private String phoneNumber;
    @NotBlank
    private String address;

    /**
     * ユーザーロール（USER, ADMIN）
     */
    @NotNull    
    private Role role;

    public static enum Role {
        USER, ADMIN
    }

    @Override
    @Nullable
    public String getId() {
        return email;
    }
}
