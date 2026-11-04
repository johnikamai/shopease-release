package com.ecommerce.payment.config;
import jakarta.persistence.*;
import tools.jackson.databind.*;
import com.ecommerce.payment.model.GroupOrderMember;
@Converter
public class MemberSnapshotConverter implements AttributeConverter<GroupOrderMember,String> {
    private static final ObjectMapper JSON=tools.jackson.databind.json.JsonMapper.builder().disable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES).build();
    public String convertToDatabaseColumn(GroupOrderMember value){try{return value==null?null:JSON.writeValueAsString(value);}catch(Exception error){throw new IllegalArgumentException("Member snapshot serialization failed",error);}}
    public GroupOrderMember convertToEntityAttribute(String value){try{return value==null?null:JSON.readValue(value,GroupOrderMember.class);}catch(Exception error){throw new IllegalArgumentException("Stored member snapshot is invalid",error);}}
}
