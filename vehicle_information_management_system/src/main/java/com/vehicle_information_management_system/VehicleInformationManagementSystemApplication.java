package com.vehicle_information_management_system;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
<<<<<<< HEAD
=======
import org.springframework.data.elasticsearch.repository.config.EnableElasticsearchRepositories;
>>>>>>> 629a544 (update)

@SpringBootApplication
@MapperScan("com.vehicle_information_management_system.mapper")
public class VehicleInformationManagementSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(VehicleInformationManagementSystemApplication.class, args);
	}

}
