package com.vehicle_information_management_system.pojo;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
<<<<<<< HEAD

/**
 * 
=======
import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

/**
 *
>>>>>>> 629a544 (update)
 * @TableName vehicle_info
 */
@TableName(value ="vehicle_info")
@Data
<<<<<<< HEAD
public class VehicleInfo {

    @TableId(value = "vehicle_id", type = IdType.AUTO)
    private Integer vehicleId;

    @TableField(value = "license_plate")
=======
@Document(indexName = "vehicle_info")
public class VehicleInfo {

    @TableId(value = "vehicle_id", type = IdType.AUTO)
    @Id
    private Integer vehicleId;

    @TableField(value = "license_plate")
    @Field(type = FieldType.Text)
>>>>>>> 629a544 (update)
    private String licensePlate;

    @TableField(value = "manufacturer")
    private String manufacturer;

    @TableField(value = "production_date")
    @JsonFormat(pattern="yyyy-MM-dd",timezone = "GMT+8")
    private Date productionDate;

    @TableField(value = "load_capacity")
    private Double loadCapacity;

    @TableField(value = "driver_id")
    private Integer driverId;

    @TableField(value = "use_status")
    private Integer useStatus;
<<<<<<< HEAD

    private DriverInfo driverInfo;
}
=======
    @TableField(exist = false)
    private DriverInfo driverInfo;
}
>>>>>>> 629a544 (update)
