package io.github.yoshikawaa.example.rest_api.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.relational.core.mapping.event.AfterConvertCallback;

import io.github.yoshikawaa.example.rest_api.model.AbstractPersistableEntity;

@Configuration
public class DataJdbcConfig {
    @Bean
    public AfterConvertCallback<AbstractPersistableEntity<?>> afterConvertCallback() {
        return entity -> {
            entity.markNotNew(); // DBから読み込まれたらフラグを折る
            return entity;
        };
    }    
}
