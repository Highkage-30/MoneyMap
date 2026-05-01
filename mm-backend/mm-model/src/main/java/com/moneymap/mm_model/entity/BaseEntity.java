package com.moneymap.mm_model.entity;

import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.LocalDateTime;

@Data
@SuperBuilder
@MappedSuperclass
@NoArgsConstructor
@RequiredArgsConstructor
public class BaseEntity {

    @Id
    protected Long id;

    protected LocalDateTime createdAt;

    protected LocalDateTime updatedAt;

    protected Boolean deleted = false;

    protected LocalDateTime deletedAt;
}