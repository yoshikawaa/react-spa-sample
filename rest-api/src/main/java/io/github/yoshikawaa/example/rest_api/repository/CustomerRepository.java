package io.github.yoshikawaa.example.rest_api.repository;

import org.springframework.data.repository.CrudRepository;

import io.github.yoshikawaa.example.rest_api.model.Customer;

public interface CustomerRepository extends CrudRepository<Customer, String> {

}
