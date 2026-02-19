package io.github.yoshikawaa.example.rest_api.model;

import java.time.LocalDate;

import org.springframework.data.annotation.Id;
import org.springframework.lang.Nullable;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class Customer extends AbstractPersistableEntity<String> {
    @Id
    private String email;
    private String password;
    private String name;
    private LocalDate registrationDate;
    private LocalDate birthDate;
    private String phoneNumber;
    private String address;

    /**
     * ユーザーロール（USER, ADMIN）
     */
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
