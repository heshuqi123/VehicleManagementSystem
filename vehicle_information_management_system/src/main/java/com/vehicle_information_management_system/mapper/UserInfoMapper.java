package com.vehicle_information_management_system.mapper;

import com.vehicle_information_management_system.dto.PeopleCount;
import com.vehicle_information_management_system.dto.TripDto;
import com.vehicle_information_management_system.pojo.UserInfo;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;

import java.util.List;

/**
* @author huawei
* @description 针对表【user_info】的数据库操作Mapper
* @createDate 2025-02-28 13:48:03
* @Entity com.vehicle_information_management_system.pojo.UserInfo
*/
public interface UserInfoMapper extends BaseMapper<UserInfo> {


    List<PeopleCount> getPeopleCountByDepartment();
}




