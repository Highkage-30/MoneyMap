package com.moneymap.mm_lib.common;

import lombok.Data;

@Data
public class CommonResponse<T> {

    private String status;
    private String message;
    private T data;
}