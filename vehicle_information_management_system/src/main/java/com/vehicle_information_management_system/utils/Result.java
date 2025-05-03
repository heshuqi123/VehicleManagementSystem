package com.vehicle_information_management_system.utils;

import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
public class Result<T> {
    // 常用状态码常量
    public static final int CODE_SUCCESS = 200;
    public static final int CODE_BAD_REQUEST = 400;
    public static final int CODE_UNAUTHORIZED = 401;
    public static final int CODE_FORBIDDEN = 403;
    public static final int CODE_NOT_FOUND = 404;
    public static final int CODE_SERVER_ERROR = 500;

    private int code;
    private String message;
    private T data;

    /**
     * 私有构造函数，强制使用静态工厂方法创建实例
     */
    private Result(int code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
    }

    /**
     * 成功结果（带数据）
     */
    public static <T> Result<T> success(T data) {
        return new Result<>(CODE_SUCCESS, "操作成功", data);
    }

    /**
     * 成功结果（自定义消息和数据）
     */
    public static <T> Result<T> success(String message, T data) {
        return new Result<>(CODE_SUCCESS, message, data);
    }

    /**
     * 错误结果（默认500错误码）
     */
    public static <T> Result<T> error(String message) {
        return new Result<>(CODE_SERVER_ERROR, message, null);
    }

    /**
     * 错误结果（自定义错误码和消息）
     */
    public static <T> Result<T> error(int code, String message) {
        return new Result<>(code, message, null);
    }

    // Getter 方法
    public int getCode() {
        return code;
    }

    public String getMessage() {
        return message;
    }

    public T getData() {
        return data;
    }

    /**
     * 判断是否成功
     */
    public boolean isSuccess() {
        return code == CODE_SUCCESS;
    }

    /**
     * 链式设置数据（返回新实例）
     */
    public Result<T> withData(T data) {
        return new Result<>(this.code, this.message, data);
    }

    /**
     * 链式设置消息（返回新实例）
     */
    public Result<T> withMessage(String message) {
        return new Result<>(this.code, message, this.data);
    }

    @Override
    public String toString() {
        return "Result{" +
                "code=" + code +
                ", message='" + message + '\'' +
                ", data=" + data +
                '}';
    }
}