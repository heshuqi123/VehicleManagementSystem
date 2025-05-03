package com.vehicle_information_management_system.pojo;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.io.Serializable;

/**
 * 
 * @TableName department_info
 */
@TableName(value ="department_info")
@Data
public class DepartmentInfo implements Serializable  {
    private static final long serialVersionUID = 1L;
    /**
     * 
     */
    @TableId(value = "department_id", type = IdType.AUTO)
    private Integer departmentId;

    /**
     * 
     */
    @TableField(value = "department_name")
    private String departmentName;

}