package com.vehicle_information_management_system.dto;

import lombok.Data;

@Data
public class VehicleWithDriver {

    private Integer vehicleId;

    private Integer driverId;

    private String name;
}
