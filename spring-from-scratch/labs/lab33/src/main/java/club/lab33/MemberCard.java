package club.lab33;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

/** Writes a member as JSON. ObjectMapper is of Jackson, a library that the starter brought. */
public class MemberCard {

    private final ObjectMapper mapper = new ObjectMapper();

    public String of(Member member) throws JsonProcessingException {
        return mapper.writeValueAsString(member);
    }
}
