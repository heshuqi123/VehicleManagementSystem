package com.vehicle_information_management_system.pojo;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.math.BigDecimal;
import java.util.Date;

import lombok.Data;

/**
 * 
 * @TableName driving_cost_info
 */
@TableName(value ="driving_cost_info")
@Data
public class DrivingCostInfo {

    @TableId(value = "cost_id", type = IdType.AUTO)
    private Integer costId;

    @TableField(value = "user_id")
    private Integer userId;

    @TableField(value = "apply_name")
    private String applyName;

    @TableField(value = "license_plate")
    private String licensePlate;

    @TableField(value = "cost")
    private Double cost;

    @TableField(value = "cost_type")
    private Integer costType;

    @TableField(value = "apply_time")
    private Date applyTime;
}