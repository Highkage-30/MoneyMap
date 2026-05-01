package com.moneymap.mm_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@ComponentScan(basePackages = {"com.moneymap"})
@EnableJpaRepositories(basePackages = "com.moneymap")
@EntityScan(basePackages = "com.moneymap")
@SpringBootApplication
public class MmServiceApplication {
	public static void main(String[] args) {
		SpringApplication.run(MmServiceApplication.class, args);
	}

}
