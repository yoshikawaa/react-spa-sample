package io.github.yoshikawaa.example.rest_api.repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.security.access.prepost.PreAuthorize;

import io.github.yoshikawaa.example.rest_api.model.Customer;

@PreAuthorize("isAuthenticated()")
public interface CustomerRepository extends CrudRepository<Customer, String> {
}
