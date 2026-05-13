package com.examly.springapp.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI attendanceOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Employee Attendance API")
                        .version("2.0")
                        .description("API documentation for Attendance System"));
    }

}