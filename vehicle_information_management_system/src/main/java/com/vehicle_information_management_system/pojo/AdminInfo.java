package com.vehicle_information_management_system.pojo;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 *
 * @TableName admin_info
 */
@TableName(value ="admin_info")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdminInfo {
    /**
     *
     */
    @TableId(value = "admin_id", type = IdType.AUTO)
    private Integer adminId;

    /**
     *
     */
    @TableField(value = "login_name")
    private String loginName;

    /**
     *
     */
    @TableField(value = "password")
    private String password;

    private String role;


}
